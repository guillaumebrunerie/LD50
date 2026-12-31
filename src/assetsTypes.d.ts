declare module "*.png?TEXTURE" {
	import { Texture } from "pixi.js";
	const texture: Texture;
	// eslint-disable-next-line import/no-unused-modules
	export default texture;
}

declare module "Spritesheet:*" {
	import { Spritesheet } from "pixi.js";
	const spritesheet: Spritesheet;
	// eslint-disable-next-line import/no-unused-modules
	export default spritesheet;
}

declare module "Sound:*" {
	import { Sound } from "@pixi/sound";
	const sound: Sound;
	// eslint-disable-next-line import/no-unused-modules
	export default sound;
}
