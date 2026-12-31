import fs from "fs";
import type { Plugin, ResolvedConfig } from "vite";

/* eslint-disable import/no-unused-modules */
export const pixiAssetPlugin = (): Plugin => {
	let config: ResolvedConfig;
	return {
		name: "pixi-asset",
		configResolved(resolvedConfig) {
			config = resolvedConfig;
		},
		// resolveId(source, importer) {
		// 	// console.log("Resolving", source);
		// 	if (!importer) {
		// 		return;
		// 	}
		// 	// The path before "/src"
		// 	const path = importer.split("/src")[0];
		// 	console.log({ path });
		// 	if (source.startsWith("Texture:")) {
		// 		return {
		// 			id: `${path}/gfx/${source.slice("Texture:".length)}.png?TEXTURE`,
		// 			moduleSideEffects: true,
		// 		};
		// 	}
		// 	if (source.startsWith("Spritesheet:")) {
		// 		return {
		// 			id: `${path}/gfx/${source.slice("Spritesheet:".length)}.png?SPRITESHEET`,
		// 			moduleSideEffects: true,
		// 		};
		// 	}
		// 	if (source.startsWith("Sound:")) {
		// 		return {
		// 			id: `${path}/audio/${source.slice("Sound:".length)}.mp3?SOUND`,
		// 			moduleSideEffects: true,
		// 		};
		// 	}
		// },
		transform(_, id) {
			// console.log("Transforming", id);
			const isTexture = id.endsWith("?texture");
			const isSpriteSheet = id.endsWith("?spritesheet");
			const isSound = id.endsWith("?sound");
			if (!isTexture && !isSpriteSheet && !isSound) {
				return;
			}
			const fileName = id.split("/").pop()?.split("?")[0];
			if (!fileName) {
				return;
			}
			const baseName = fileName.split(".")[0];
			const dir = isSound ? "audio" : "gfx";

			if (config.command === "build") {
				this.emitFile({
					type: "asset",
					fileName: `${dir}/${fileName}`,
					source: fs.readFileSync(id.split("?")[0]),
				});
				if (isSpriteSheet) {
					this.emitFile({
						type: "asset",
						fileName: `${dir}/${baseName}.json`,
						source: fs.readFileSync(
							id.split("?")[0].replace(".png", ".json"),
						),
					});
				}
			}

			const code = `
import { Assets } from "pixi.js";
import "@pixi/sound";
const asset = Assets.load("${dir}/${isSpriteSheet ? baseName + ".json" : fileName}");
export default asset;
`;

			// 			const code = `
			// import { Assets } from "pixi.js";
			// ${isSound ? 'import "@pixi/sound";' : ""}
			// // console.log("Starting to load asset ${url}");
			// await new Promise(resolve => {
			// 	window.setTimeout(resolve, 100);
			// });

			// const oldConsoleWarn = console.warn;
			// console.warn = (...args) => {
			// 	// if (args[0] === "[Cache] already has key:") {
			// 	// 	return;
			// 	// }
			// 	// oldConsoleWarn(...args);
			// };
			// const asset = await Assets.load("${isSound ? "audio" : "gfx"}/${url}");
			// console.warn = oldConsoleWarn;

			// console.log("Loaded asset ${url}");
			// export default asset;
			// `;
			return code;
		},
		async handleHotUpdate({ modules, read }) {
			await read();
			return modules;
		},
		enforce: "pre",
	};
};
