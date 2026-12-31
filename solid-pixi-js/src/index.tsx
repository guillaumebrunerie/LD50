import {
	type IApplicationOptions,
	type DisplayObject,
	Texture,
	Application,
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
	ObservablePoint,
	Geometry,
	MeshMaterial,
    ParticleContainer,
    BitmapFont,
} from "pixi.js";
import { type Accessor, createContext, createRoot, useContext } from "solid-js";
import { createRenderer } from "solid-js/universal";
import { JSX, PIXIElement } from "./jsx-runtime";

export const {
	render,
	effect,
	memo,
	createComponent,
	createElement,
	createTextNode,
	insertNode,
	insert,
	spread,
	setProp,
	mergeProps,
	use,
} = createRenderer<DisplayObject>({
	createElement: (tag: string) => {
		switch (tag) {
			case "container": return new Container();
			case "graphics": return new Graphics();
			case "sprite": return new Sprite();
			case "text": return new Text();
			case "bitmaptext": return new BitmapText("", {fontName: Object.keys(BitmapFont.available)[0]});
			case "tilingsprite": return new TilingSprite(Texture.EMPTY);
			case "animatedsprite": return new AnimatedSprite([Texture.EMPTY]);
			case "mesh": return new Mesh(new Geometry(), new MeshMaterial(Texture.EMPTY));
			case "ninesliceplane": return new NineSlicePlane(Texture.EMPTY);
			case "simplemesh": return new SimpleMesh();
			case "simpleplane": return new SimplePlane(Texture.EMPTY);
			case "simplerope": throw new Error("SimpleRope is not implemented yet");
			case "particlecontainer": return new ParticleContainer();
			default: throw new Error(`Unknown element: "${tag}"`);
		}
	},

	createTextNode: (value: string) => {
		if (value === "") {
			return new Container();
		}
		throw new Error(`Text nodes are not available in PIXI, attempting to create text node with contents "${value}".`);
	},

	replaceText: () => {
		throw new Error("Text nodes are not available in PIXI.");
	},

	isTextNode: () => {
		return false;
	},

	setProperty: <T,>(node: DisplayObject, name: string, value: T, _prev?: T) => {
		const current = node[name as keyof DisplayObject];
		if (current instanceof ObservablePoint) {
			// Observable points are treated specially to use the setter
			if (Array.isArray(value)) {
				current.set(value[0], value[1]);
			} else {
				current.set(value as number);
			}
		} else if (node instanceof AnimatedSprite && name == "textures"){
			// Changing the textures of an animated sprites should start the
			// animation
			node[name] = value as Texture[];
			node.play();
		} else if (node instanceof AnimatedSprite && name == "initialFrame"){
			if (!node.__solid_pixi_js_initialFrameSet) {
				node.__solid_pixi_js_initialFrameSet = true;
				node.currentFrame = value as number;
			}
		} else {
			node[name as never] = value as never;
		}
	},

	insertNode: (parent: DisplayObject, node: DisplayObject, anchor?: DisplayObject) => {
		if (!(parent instanceof Container)) {
			throw new Error("Only containers can have children.");
		}
		if (anchor) {
			parent.addChildAt(node, parent.getChildIndex(anchor));
		} else {
			parent.addChild(node);
		}
	},

	removeNode: (parent: DisplayObject, node: DisplayObject) => {
		parent.removeChild(node);
	},

	getParentNode: (node: DisplayObject) => {
		return node.parent;
	},

	getFirstChild: (node: DisplayObject) => {
		if (!(node instanceof Container)) {
			return;
		}
		return node.children[0];
	},

	getNextSibling: (node: DisplayObject) => {
		const i = node.parent.getChildIndex(node) + 1;
		if (node.parent.children.length == i) {
			return;
		} else {
			return node.parent.getChildAt(i);
		}
	},
});

const AppContext = createContext<Application<HTMLCanvasElement>>();
export const useApp = () => {
	const app = useContext(AppContext);
	if (!app) {
		throw new Error("Called useApp outside a PIXI Application");
	}
	return app;
}

// Renders a PIXI.Application with the given contents, in the given node, and
// with the given options.
export const renderApplication = (
	contents: () => DisplayObject,
	node: HTMLElement,
	options?: Partial<IApplicationOptions>,
) => {
	let rootDisposer: () => void;
	let app: Application<HTMLCanvasElement>;
	let renderDisposer: () => void;

	createRoot(dispose => {
		rootDisposer = dispose;
		app = new Application<HTMLCanvasElement>(options);
		app.start();
		node.appendChild(app.view);
		// renderDisposer = render(contents, app.stage);
		renderDisposer = render(() => createComponent(AppContext.Provider, {
			value: app,
			get children() {
				return contents()
			}
		}), app.stage);
	});

	return () => {
		renderDisposer();
		app.destroy(true);
		rootDisposer();
	}
}

// Those exports seem to have the wrong types, they work but give Typescript
// errors
export {
	For,
	// Show,
	Suspense,
	SuspenseList,
	Switch,
	Match,
	Index,
	ErrorBoundary
} from "solid-js";



// Attempt to redefine Show with the correct JSX.Element type, but it still does
// not work :(

import { Show as OldShow } from "solid-js";

type RequiredParameter<T> = T extends () => unknown ? never : T;
/**
 * Conditionally render its children or an optional fallback component
 * @description https://www.solidjs.com/docs/latest/api#show
 */
export function Show<T, TRenderFunction extends (item: Accessor<NonNullable<T>>) => PIXIElement>(props: {
    children: PIXIElement | RequiredParameter<TRenderFunction>;
    when: T | undefined | null | false;
    keyed?: false;
    fallback?: PIXIElement;
}): PIXIElement;
export function Show<T, TRenderFunction extends (item: NonNullable<T>) => PIXIElement>(props: {
    when: T | undefined | null | false;
    keyed: true;
    fallback?: PIXIElement;
    children: PIXIElement | RequiredParameter<TRenderFunction>;
}): PIXIElement;

export function Show(props: any): PIXIElement {
	return OldShow(props) as any;
}
