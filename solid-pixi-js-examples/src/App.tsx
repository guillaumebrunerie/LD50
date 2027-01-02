/** @jsxImportSource solid-js */
import type { DisplayObject } from "pixi.js";
import { createResource, createSignal, For, type Resource } from "solid-js";
import { renderApplication } from "solid-pixi-js";

type Example = {directory: string, file: string};

const examples: Example[] = [
	{directory: "demos-basic", file: "container"},
	{directory: "demos-basic", file: "tinting"},
	{directory: "demos-basic", file: "blendmodes"},
	{directory: "demos-basic", file: "cacheAsBitmap"},
	{directory: "demos-basic", file: "simpleplane"},
	{directory: "sprite", file: "animatedsprite-explosion"},
	{directory: "sprite", file: "tiling-sprite"},
	{directory: "sprite", file: "video"},
	{directory: "text", file: "text"},
	{directory: "text", file: "bitmap-text"},
	{directory: "graphics", file: "dynamic"},
	{directory: "events", file: "dragging"},
	{directory: "masks", file: "graphics"},
	{directory: "masks", file: "sprite"},
];

// TODO:
// Masks: sprite
// Blur

const App = () => {
	const [example, setExample] = createSignal(examples[0]);
	const [component] = createResource<() => DisplayObject, Example>(example, async ({directory, file}) => (
		(await import(`../examples/js/${directory}/${file}.tsx`)).Example
	));
	const [background] = createResource<string, Example>(example, async ({directory, file}) => (
		(await import(`../examples/js/${directory}/${file}.tsx`)).background
	));
	const [text] = createResource<string, Example>(example, async ({directory, file}) => (
		(await import(`../examples/js/${directory}/${file}.tsx?raw`)).default
	));
	const renderExample = (component: () => DisplayObject, background: string) => (node: HTMLDivElement) => {
		renderApplication(component, node, {
			background,
			width: 800,
			height: 600,
		});
	}

	return (
		<main>
			<select onInput={e => setExample(examples[Number(e.currentTarget.value)])}>
				<For each={examples}>{
					(example, i) => <option value={i()}>{example.file}</option>
				}</For>
			</select>
			{(() => <div ref={renderExample(component, background())}/>)()}
			<pre style={{"tab-size": 4}}>
				{text()}
			</pre>
		</main>
	)
}

export default App;
