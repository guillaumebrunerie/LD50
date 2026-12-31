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
} from "pixi.js";
import { createContext, createRoot, useContext } from "solid-js";
import { createRenderer } from "solid-js/universal";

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
			case "bitmaptext": return new BitmapText("");
			case "tilingsprite": return new TilingSprite(Texture.EMPTY);
			case "animatedsprite": return new AnimatedSprite([Texture.EMPTY]);
			case "mesh": return new Mesh(new Geometry(), new MeshMaterial(Texture.EMPTY));
			case "ninesliceplane": return new NineSlicePlane(Texture.EMPTY);
			case "simplemesh": return new SimpleMesh();
			case "simpleplane": return new SimplePlane(Texture.EMPTY);
			case "simplerope": throw new Error("SimpleRope is not implemented yet");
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
			if (Array.isArray(value)) {
				current.set(value[0], value[1]);
			} else {
				current.set(value as number);
			}
		} else if (node instanceof AnimatedSprite && name == "textures"){
			node[name] = value;
			node.play();
		} else if (name.startsWith("get:")) {
			value(node[name.slice(4)]);
		} else {
			node[name] = value;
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
		renderDisposer = render(() => (
			<AppContext.Provider value={app}>
				{contents()}
			</AppContext.Provider>
		), app.stage);
	});

	return () => {
		renderDisposer();
		app.destroy(true);
		rootDisposer();
	}
}
