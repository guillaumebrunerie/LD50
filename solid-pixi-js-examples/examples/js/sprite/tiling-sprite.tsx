import { Texture } from "pixi.js";
import { createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

// create a texture from an image path
const texture = Texture.from('examples/assets/p2.jpeg');

export const Example = () => {
	const app = useApp();
	const [count, setCount] = createSignal(0);
	const [x, setX] = createSignal(0);
	const [y, setY] = createSignal(0);
	app.ticker.add(() => {
		setCount(count() + 0.005);
		setX(x() + 1);
		setY(y() + 1);
	});
	return (
		<tilingsprite
			texture={texture}
			width={app.screen.width}
			height={app.screen.height}
			tileScale={[2 + Math.sin(count()), 2 + Math.cos(count())]}
			tilePosition={[x(), y()]}
		/>
	)
}
// const tilingSprite = new PIXI.TilingSprite(
//     texture,
//     app.screen.width,
//     app.screen.height,
// );
// app.stage.addChild(tilingSprite);

// let count = 0;

// app.ticker.add(() => {
//     count += 0.005;

//     tilingSprite.tileScale.x = 2 + Math.sin(count);
//     tilingSprite.tileScale.y = 2 + Math.cos(count);

//     tilingSprite.tilePosition.x += 1;
//     tilingSprite.tilePosition.y += 1;
// });
