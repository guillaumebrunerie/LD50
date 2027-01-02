import { TextStyle } from "pixi.js";

export const background = "#1099bb";

export const Example = () => {

	const style = new TextStyle({
		fontFamily: 'Arial',
		fontSize: 36,
		fontStyle: 'italic',
		fontWeight: 'bold',
		fill: ['#ffffff', '#00ff99'], // gradient
		stroke: '#4a1850',
		strokeThickness: 5,
		dropShadow: true,
		dropShadowColor: '#000000',
		dropShadowBlur: 4,
		dropShadowAngle: Math.PI / 6,
		dropShadowDistance: 6,
		wordWrap: true,
		wordWrapWidth: 440,
		lineJoin: 'round',
	});

	const skewStyle = new TextStyle({
		fontFamily: 'Arial',
		dropShadow: true,
		dropShadowAlpha: 0.8,
		dropShadowAngle: 2.1,
		dropShadowBlur: 4,
		dropShadowColor: '0x111111',
		dropShadowDistance: 10,
		fill: ['#ffffff'],
		stroke: '#004620',
		fontSize: 60,
		fontWeight: 'lighter',
		lineJoin: 'round',
		strokeThickness: 12,
	});

	return (
		<container>
			<text
				text="Basic text in pixi"
				x={50}
				y={100}
			/>
			<text
				text="Rich text with a lot of options and across multiple lines"
				style={style}
				x={50}
				y={220}
			/>
			<text
				text="SKEW IS COOL"
				style={skewStyle}
				skew={[0.65, -0.3]}
				anchor={0.5}
				x={300}
				y={480}
			/>
		</container>
	)
}
