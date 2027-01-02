// TODO: antialias

import { Graphics } from "pixi.js";
import { createEffect, createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

const Background = () => (
	<graphics
		ref={graphics => {
			// set a fill and line style
			graphics.beginFill(0xFF3300);
			graphics.lineStyle(10, 0xffd900, 1);

			// draw a shape
			graphics.moveTo(50, 50);
			graphics.lineTo(250, 50);
			graphics.lineTo(100, 100);
			graphics.lineTo(250, 220);
			graphics.lineTo(50, 220);
			graphics.lineTo(50, 50);
			graphics.closePath();
			graphics.endFill();

			// set a fill and line style again
			graphics.lineStyle(10, 0xFF0000, 0.8);
			graphics.beginFill(0xFF700B, 1);

			// draw a second shape
			graphics.moveTo(210, 300);
			graphics.lineTo(450, 320);
			graphics.lineTo(570, 350);
			graphics.quadraticCurveTo(600, 0, 480, 100);
			graphics.lineTo(330, 120);
			graphics.lineTo(410, 200);
			graphics.lineTo(210, 300);
			graphics.closePath();
			graphics.endFill();

			// draw a rectangle
			graphics.lineStyle(2, 0x0000FF, 1);
			graphics.drawRect(50, 250, 100, 100);

			// draw a circle
			graphics.lineStyle(0);
			graphics.beginFill(0xFFFF0B, 0.5);
			graphics.drawCircle(470, 200, 100);
			graphics.endFill();

			graphics.lineStyle(20, 0x33FF00);
			graphics.moveTo(30, 30);
			graphics.lineTo(600, 300);
		}}
	/>
);

const Thing = (props: {count: number}) => {
	let thing: Graphics;

	createEffect(() => {
		const count = props.count;
		thing.clear();
		thing.lineStyle(10, 0xff0000, 1);
		thing.beginFill(0xffFF00, 0.5);

		thing.moveTo(-120 + Math.sin(count) * 20, -100 + Math.cos(count) * 20);
		thing.lineTo(120 + Math.cos(count) * 20, -100 + Math.sin(count) * 20);
		thing.lineTo(120 + Math.sin(count) * 20, 100 + Math.cos(count) * 20);
		thing.lineTo(-120 + Math.cos(count) * 20, 100 + Math.sin(count) * 20);
		thing.lineTo(-120 + Math.sin(count) * 20, -100 + Math.cos(count) * 20);
		thing.closePath();
	});

	return (
		<graphics
			ref={thing}
			x={800 / 2}
			y={600 / 2}
			rotation={props.count * 0.1}
		/>
	)
};

const RandomLine = () => (
	<graphics
		ref={graphics => {
			graphics.lineStyle(Math.random() * 30, Math.random() * 0xFFFFFF, 1);
			graphics.moveTo(Math.random() * 800, Math.random() * 600);
			graphics.bezierCurveTo(
				Math.random() * 800, Math.random() * 600,
				Math.random() * 800, Math.random() * 600,
				Math.random() * 800, Math.random() * 600,
			);
		}}/>
);

export const Example = () => {
	const app = useApp();

	const [count, setCount] = createSignal(0);
	app.ticker.add(() => {
		setCount(count() + 0.1);
	});

	const [randomLinesAmount, setRandomLinesAmount] = createSignal(0);

	return (
		<container
			interactive
			hitArea={app.screen}
			onpointerdown={() => setRandomLinesAmount(randomLinesAmount() + 1)}
		>
			<Background/>
			<Thing count={count()}/>
			<Index each={Array(randomLinesAmount())}>
				{() => <RandomLine/>}
			</Index>
		</container>
	)
};
