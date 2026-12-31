import { Texture, Assets, Spritesheet } from "pixi.js";

const textures = [
	"Bg",
	"BgGround",
	"Logo",
	"StartBtnOn",
	"StartBtnDefault",
	"TreeCoronaBack",
	"TreeCoronaFront",
] as const;

export const Textures = Object.fromEntries(textures.map((filename: string) => [
	filename,
	Texture.from(`./gfx/${filename}.png`),
])) as {
	[Key in (typeof textures)[number]]: Texture;
};

const makeSpritesheet = async (filename: string) => {
	const spritesheet = await Assets.load<Spritesheet>(`./gfx/${filename}.json`);
	return Object.assign(
		{
			animation: spritesheet.data.frames.map((_, i) => spritesheet.textures[i]),
		},
		Object.fromEntries(Object.entries(spritesheet.data.frames).map(([i, {filename}]) => (
			[filename, spritesheet.textures[i]]
		))),
	);
}

const spritesheets = [
	"Font",
	"LifeBar",
	"Tree",
	"BranchFall",
	"Bird_Big_FlyingLoop",
	"Bird_Medium_FlyingLoop",
	"Bird_Small_FlyingLoop",
	"Bird_Big_Land",
	"Bird_Medium_Land",
	"Bird_Small_Land",
] as const;

export const Spritesheets = {} as {
	[Key in (typeof spritesheets)[number]]: {animation: Texture[]} & {[key: string]: Texture};
};

for (const filename of spritesheets) {
	Spritesheets[filename] = await makeSpritesheet(filename);
}
