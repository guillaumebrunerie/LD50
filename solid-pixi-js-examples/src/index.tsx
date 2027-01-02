/* @refresh reload */
import App from "./App";
import { render } from "solid-js/web";

const root = document.getElementById("root");

if (!(root instanceof HTMLElement)) {
	throw new Error(
		"Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got mispelled?",
	);
}

render(App, root);
