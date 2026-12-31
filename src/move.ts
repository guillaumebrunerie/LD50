import type { Point } from "./util";

export const move = (from: Point, to: Point, delta: number, speed: number) => {
	if (from.x === to.x && from.y === to.y) {
		return { arrived: true, position: from };
	}
	const deltaX = to.x - from.x;
	const deltaY = to.y - from.y;
	const dist = delta * speed;
	const totalDist = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
	if (dist >= totalDist) {
		return { arrived: true, position: to };
	}
	return {
		arrived: false,
		position: {
			x: from.x + (dist / totalDist) * deltaX,
			y: from.y + (dist / totalDist) * deltaY,
		},
	};
};
