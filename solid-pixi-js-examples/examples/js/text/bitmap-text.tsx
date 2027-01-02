import { Assets } from "pixi.js";

await Assets.load("examples/assets/bitmap-font/desyrel.xml")

export const Example = () => {
	return (
		<bitmaptext
			text="bitmap fonts are supported!\nWoo yay!"
			fontName="Desyrel"
			fontSize={55}
			align="left"
			x={50}
			y={200}
		/>
	)
}

export const background = "#1099bb";
