import { Sprite, Texture } from "pixi.js";
import { createMemo, createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

export const Example = () => {
	const app = useApp();
	const [position, setPosition] = createSignal({x: 310, y: 190});
	const [target, setTarget] = createSignal({x: 0, y: 0});
	const reset = () => {
		setTarget({
			x: Math.floor(Math.random() * 550),
			y: Math.floor(Math.random() * 300),
		});
	};

	app.ticker.add(() => {
		setPosition({
			x: position().x + (target().x - position().x) * 0.1,
			y: position().y + (target().y - position().y) * 0.1,
		})
		if (Math.abs(position().x - target().x) < 1) {
			reset();
		}
	})

	const mask = createMemo(() => (
		<sprite
			texture={Texture.from("examples/assets/flowerTop.png")}
			anchor={0.5}
			x={position().x}
			y={position().y}
		/>
	));

	return (
		<container
			interactive
		>
			<sprite
				texture={Texture.from("examples/assets/bg_plane.jpg")}
			/>
			<sprite
				texture={Texture.from("examples/assets/cells.png")}
				scale={1.5}
				mask={mask()}
			/>
			{mask()}
		</container>
	)
}
