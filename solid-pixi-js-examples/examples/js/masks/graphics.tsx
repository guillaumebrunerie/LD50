import { Graphics, TextStyle, Texture } from "pixi.js";
import { createEffect, createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

export const Example = () => {
	const app = useApp();
	const [isMasked, setIsMasked] = createSignal(true);
	const [count, setCount] = createSignal(0);
	app.ticker.add(() => {
		setCount(count() + 0.1);
	});

	const thing = (
		<graphics
			x={app.screen.width / 2}
			y={app.screen.height / 2}
		/> as Graphics
	)

	createEffect(() => {
		thing.clear();

		thing.beginFill(0x8bc5ff, 0.4);
		thing.moveTo(-120 + Math.sin(count()) * 20, -100 + Math.cos(count()) * 20);
		thing.lineTo(120 + Math.cos(count()) * 20, -100 + Math.sin(count()) * 20);
		thing.lineTo(120 + Math.sin(count()) * 20, 100 + Math.cos(count()) * 20);
		thing.lineTo(-120 + Math.cos(count()) * 20, 100 + Math.sin(count()) * 20);
		thing.rotation = count() * 0.1;
	});

	return (
		<container
			interactive
			onpointertap={() => setIsMasked(!isMasked())}
		>
			<sprite
				texture={Texture.from("examples/assets/bg_rotate.jpg")}
				anchor={0.5}
				x={app.screen.width / 2}
				y={app.screen.height / 2}
				rotation={count() / 10}
			/>
			<container
				x={app.screen.width / 2}
				y={app.screen.height / 2}
				mask={isMasked() ? thing : null}
			>
				<sprite
					texture={Texture.from("examples/assets/bg_scene_rotate.jpg")}
					anchor={0.5}
					rotation={-count() / 10}
				/>
				<sprite
					texture={Texture.from("examples/assets/light_rotate_2.png")}
					anchor={0.5}
					rotation={count() / 10}
				/>
				<sprite
					texture={Texture.from("examples/assets/light_rotate_1.png")}
					anchor={0.5}
					rotation={2 * count() / 10}
				/>
				<sprite
					texture={Texture.from("examples/assets/panda.png")}
					anchor={0.5}
					scale={[1 + Math.sin(count()) * 0.04, 1 + Math.cos(count()) * 0.04]}
				/>
			</container>
			{thing}
			<text
				text="Click or tap to turn masking on / off."
				style={new TextStyle({
					fontFamily: 'Arial',
					fontSize: 12,
					fontWeight: 'bold',
					fill: 'white',
				})}
				x={10}
				y={app.screen.height - 26}
			/>
		</container>
	)
}
