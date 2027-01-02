import { Assets, Texture } from "pixi.js";
import { useApp } from "solid-pixi-js";

await Assets.load("examples/assets/spritesheet/mc.json");
// create an array to store the textures
const explosionTextures: Texture[] = [];
let i;

for (i = 0; i < 26; i++) {
	const texture = Texture.from(`Explosion_Sequence_A ${i + 1}.png`);
	explosionTextures.push(texture);
}

const Explosion = () => {
	const app = useApp();
	const x = Math.random() * app.screen.width;
	const y = Math.random() * app.screen.height;
	const rotation = Math.random() * Math.PI;
	const scale = 0.75 + Math.random() * 0.5;
	const initialFrame = Math.random() * 26 | 0;
	return (
		<animatedsprite
			textures={explosionTextures}
			initialFrame={initialFrame}
			anchor={0.5}
			x={x}
			y={y}
			rotation={rotation}
			scale={scale}
		/>
	);
}

export const Example = () => {
	return (
		<Index each={Array(50)}>
			{() => <Explosion/>}
		</Index>
	)
}
