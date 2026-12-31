import type {
	DisplayObject,
	Container,
	Graphics,
	Sprite,
	Text,
	BitmapText,
	TilingSprite,
	AnimatedSprite,
	Mesh,
	NineSlicePlane,
	SimpleMesh,
	SimplePlane,
	SimpleRope,
	ParticleContainer,
	ObservablePoint,
} from "pixi.js";


export type PIXIElement = DisplayObject

export namespace JSX {
	export type Element = PIXIElement;
	export interface IntrinsicElements {
		container: ConvertPIXIType<Container>,
		graphics: ConvertPIXIType<Graphics>,
		sprite: ConvertPIXIType<Sprite>,
		text: ConvertPIXIType<Text>,
		bitmaptext: ConvertPIXIType<BitmapText>,
		tilingsprite: ConvertPIXIType<TilingSprite>,
		animatedsprite: ConvertPIXIType<AnimatedSprite> & {initialFrame: number},
		mesh: ConvertPIXIType<Mesh>,
		ninesliceplane: ConvertPIXIType<NineSlicePlane>,
		simplemesh: ConvertPIXIType<SimpleMesh>,
		simpleplane: ConvertPIXIType<SimplePlane>,
		simplerope: ConvertPIXIType<SimpleRope>,
		particlecontainer: ConvertPIXIType<ParticleContainer>,
	}
};

// This type automatically converts the type of a PIXI class into the type of
// suitable attributes to use in JSX.
// It takes the PIXI type, remove keys that should not be accessible through
// JSX, converts some types, and adds the ref key.
type ConvertPIXIType<T> = {
	[Key in keyof T as RemoveUnsuitableKeys<T, Key>]?: ConvertedType<T[Key]>
} & {
	ref?: T | ((node: T) => void),
};

type RemoveUnsuitableKeys<T, Key extends keyof T> =
	Key extends MethodOf<T> ? never :
	Key extends ReadonlyPropertyOf<T> ? never :
	Key extends WeirdProperty ? never :
	Key;

// Remove methods

type MethodOf<T> = keyof {
	[K in keyof T as T[K] extends Function ? K : never]: K
};

// Remove readonly properties as they cannot be set

type IfEquals<X, Y, A, B> =
	(<T>() => T extends X ? 1 : 2) extends
	(<T>() => T extends Y ? 1 : 2) ? A : B;

type ReadonlyPropertyOf<T> = {
	[P in keyof T]: IfEquals<{[Q in P]: T[P]}, {-readonly [Q in P]: T[P]}, never, P>
}[keyof T];

// Remove underscored and other special properties we do not want to have

type WeirdProperty = `_${string}` | "transform" | "parent";

// Convert observable points to either one or two numbers, as this is what the
// setter expects.

type ConvertedType<T> =
	T extends ObservablePoint ? (number | [number, number])
	: T;
