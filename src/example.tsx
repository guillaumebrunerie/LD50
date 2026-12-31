import { Texture } from "pixi.js";
import { Index, createSignal } from "solid-js";
import { useApp } from "./renderer";

// Create a new texture
const texture = Texture.from("./gfx/BeeHive.png");

const Example = () => {
	const app = useApp()!;

	// Rotate
	const [rotation, setRotation] = createSignal(0);
	app.ticker.add((delta: number) => {
		setRotation(rotation() - 0.01 * delta);
	});

	return (
		<container
			x={app.screen.width / 2}
			y={app.screen.height / 2}
			rotation={rotation()}
		>
			<Index each={Array(25)}>
				{(_, i) => (
					<sprite
						texture={texture}
						anchor={0.5}
						x={(i % 5) * 40 - 80}
						y={Math.floor(i / 5) * 40 - 80}
						scale={0.4}
					/>
				)}
			</Index>
		</container>
	)
}

export default Example;

// // Create a 5x5 grid of bunnies
// for (let i = 0; i < 25; i++) {
//     const bunny = new PIXI.Sprite(texture);
//     bunny.anchor.set(0.5);
//     bunny.x = (i % 5) * 40;
//     bunny.y = Math.floor(i / 5) * 40;
//     container.addChild(bunny);
// }

// // Move container to the center
// container.x = app.screen.width / 2;
// container.y = app.screen.height / 2;

// // Center bunny sprite in local container coordinates
// container.pivot.x = container.width / 2;
// container.pivot.y = container.height / 2;

// // Listen for animate update
// app.ticker.add((delta) => {
//     // rotate the container!
//     // use delta to create frame-independent transform
//     container.rotation -= 0.01 * delta;
// });
