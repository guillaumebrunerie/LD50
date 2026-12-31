/* @refresh reload */
import { renderApplication } from "solid-pixi-js";
import App from "./App";

const root = document.getElementById("root");

if (!(root instanceof HTMLElement)) {
	throw new Error(
		"Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got mispelled?",
	);
}

const width = 720;
const height = 1280;

const cleanup = renderApplication(App, root, {
	backgroundColor: 0x10bb99,
	width,
	height,
});

if (import.meta.hot) {
	import.meta.hot.dispose(cleanup);
}
