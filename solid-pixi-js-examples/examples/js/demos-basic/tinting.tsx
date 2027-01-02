import { Rectangle, Texture } from "pixi.js";
import { createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

const texture = Texture.from("examples/assets/eggHead.png");

const Dude = ({bounds}: {bounds: Rectangle}) => {
	const app = useApp();
	const [x, setX] = createSignal(Math.random() * app.screen.width);
	const [y, setY] = createSignal(Math.random() * app.screen.height);
	const [direction, setDirection] = createSignal(Math.random() * Math.PI * 2);
	const turningSpeed = Math.random() - 0.8;
	const speed = 2 + Math.random() * 2;
	const tint = Math.random() * 0xFFFFFF;
	const scale = 0.8 + Math.random() * 0.3;
	app.ticker.add(() => {
		setDirection(direction() + turningSpeed * 0.01);
		setX(x() + Math.sin(direction()) * speed);
		setY(y() + Math.cos(direction()) * speed);

		// wrap the dudes by testing their bounds...
		if (x() < bounds.x) {
			setX(x() + bounds.width);
		} else if (x() > bounds.x + bounds.width) {
			setX(x() - bounds.width);
		}

		if (y() < bounds.y) {
			setY(y() + bounds.height);
		} else if (y() > bounds.y + bounds.height) {
			setY(y() - bounds.height);
		}
	});
	return (
		<sprite
			texture={texture}
			anchor={0.5}
			scale={scale}
			tint={tint}
			x={x()}
			y={y()}
			rotation={-direction() - Math.PI / 2}
		/>
	)
}

const totalDudes = 20;

export const Example = () => {
	const app = useApp();

	const dudeBoundsPadding = 100;
	const dudeBounds = new Rectangle(
		-dudeBoundsPadding,
		-dudeBoundsPadding,
		app.screen.width + dudeBoundsPadding * 2,
		app.screen.height + dudeBoundsPadding * 2,
	);

	return (
		<Index each={Array(totalDudes)}>
			{() => <Dude bounds={dudeBounds}/>}
		</Index>
	)
}
