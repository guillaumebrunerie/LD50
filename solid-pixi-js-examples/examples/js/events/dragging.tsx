import { FederatedPointerEvent, SCALE_MODES, Sprite, Texture } from "pixi.js";
import { createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

export const background = "#1099bb";

// create a texture from an image path
const texture = Texture.from('examples/assets/bunny.png');

// Scale mode for pixelation
texture.baseTexture.scaleMode = SCALE_MODES.NEAREST;

const Bunny = () => {
	const app = useApp();
	const [x, setX] = createSignal(Math.floor(Math.random() * app.screen.width));
	const [y, setY] = createSignal(Math.floor(Math.random() * app.screen.height));
	const [isDragging, setIsDragging] = createSignal(false);
	const onDragStart = () => {
		setIsDragging(true);
	}
	const onDragEnd = () => {
		setIsDragging(false);
	}
	const onDragMove = (event: FederatedPointerEvent) => {
		const point = sprite.parent.toLocal(event.global);
		setX(point.x);
		setY(point.y);
	}
	let sprite: Sprite;
	return (
		<sprite
			ref={sprite}
			texture={texture}
			interactive
			cursor="pointer"
			anchor={0.5}
			x={x()}
			y={y()}
			scale={3}
			alpha={isDragging() ? 0.5 : 1}
			onpointerdown={onDragStart}
			onglobalpointermove={(event) => isDragging() && onDragMove(event)}
			onpointerup={onDragEnd}
			onpointerupoutside={onDragEnd}
		/>
	)
}

export const Example = () => {

	return (
		<container>
			<Index each={Array(10)}>
				{() => <Bunny/>}
			</Index>
		</container>
	)
}
