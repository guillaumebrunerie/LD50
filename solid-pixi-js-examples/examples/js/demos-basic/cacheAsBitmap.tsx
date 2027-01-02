import { Assets, Texture } from "pixi.js";
import { createSignal, Index } from "solid-js";
import { useApp } from "solid-pixi-js";

await Assets.load('examples/assets/spritesheet/monsters.json');

const alienFrames = [
	'eggHead.png',
	'flowerTop.png',
	'helmlok.png',
	'skully.png',
];

const Alien = ({i}: {i: number}) => {
	const x = Math.random() * 800 - 400;
	const y = Math.random() * 600 - 300;
	const tint = Math.random() * 0xFFFFFF;
	const [rotation, setRotation] = createSignal(0);

	const app = useApp()
	app.ticker.add(() => {
		setRotation(rotation() + 0.1);
	});

	return (
		<sprite
			texture={Texture.from(alienFrames[i % 4])}
			anchor={0.5}
			x={x}
			y={y}
			rotation={rotation()}
			tint={tint}
		/>
	)
};

export const Example = () => {
	const [count, setCount] = createSignal(0);
	const [rotation, setRotation] = createSignal(0);
	const app = useApp();
	app.ticker.add(() => {
		setCount(count() + 0.01);
		setRotation(rotation() + 0.01);
	})
	const [cacheAsBitmap, setCacheAsBitmap] = createSignal(false);

	return (
		<container
			x={400}
			y={300}
			scale={Math.sin(count())}
			rotation={rotation()}
			interactive
			onpointertap={() => setCacheAsBitmap(!cacheAsBitmap())}
			cacheAsBitmap={cacheAsBitmap()}
		>
			<Index each={Array(100)}>
				{(_, i) => <Alien i={i}/>}
			</Index>
		</container>
	)
}
