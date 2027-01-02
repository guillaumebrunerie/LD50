import { Texture } from "pixi.js";
import { createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

// Create a new texture
const texture = Texture.from("examples/assets/bunny.png");

export const Example = () => {
	const [rotation, setRotation] = createSignal(0);
	const app = useApp();
	app.ticker.add((delta) => {
		setRotation(rotation() - 0.01 * delta);
	});

	return (
		<container
			x={app.screen.width / 2}
			y={app.screen.height / 2}
			pivot={80}
			rotation={rotation()}
		>
			<Index each={Array(25)}>
				{(_, i) => <sprite texture={texture} anchor={0.5} x={(i % 5) * 40} y={Math.floor(i / 5) * 40}/>}
			</Index>
		</container>
	);
}

export const background = "#1099bb";
