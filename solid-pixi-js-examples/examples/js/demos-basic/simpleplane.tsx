import { Buffer, Texture } from "pixi.js";
import { createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

export const Example = () => {
	const app = useApp();
	const [timer, setTimer] = createSignal(0);
	app.ticker.add(() => {
		// Randomize the vertice positions a bit to create movement.
		for (let i = 0; i < buffer.data.length; i++) {
			buffer.data[i] += Math.sin((timer() / 10) + i) * 0.5;
		}
		buffer.update();
		setTimer(timer() + 1);
	})
	let buffer: Buffer;

	return (
		<simpleplane
			ref={(plane) => {
				buffer = plane.geometry.getBuffer('aVertexPosition');
			}}
			texture={Texture.from("examples/assets/bg_grass.jpg")}
			x={100}
			y={100}
		/>
	)
}

export const background = "#1099bb";
