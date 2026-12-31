export type Point = {
	x: number;
	y: number;
};

export const randomDestination = (angle: number, dir: number) => {
	const a = (angle * Math.PI) / 180;
	const x = dir * (500 + Math.random() * 100);
	const y = -800 - 400 * Math.random();
	return {
		x: x * Math.cos(a) + y * Math.sin(a),
		y: -x * Math.sin(a) + y * Math.cos(a),
	};
};

export const distance = (a: Point, b: Point) =>
	Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
