import { newBranches, tickBranch } from "./branchesLogic";

const birdSpeedFactor = [0.015, 0.03, 0.045, 0.06, 0.075];
const limitAngle = 25; // Max angle before the game is lost

export const newTree = (angle = 0) => ({
	angle,
	speed: 0,
	level: 1,
	broken: false,
	health: 0,
	branches: newBranches(),
});

export type Tree = ReturnType<typeof newTree>;

export const chopTree = (tree: Tree) => {
	tree.level++;
};

export const tickTree = (
	tree: Tree,
	weight: number,
	gameOver: () => void,
	delta: number,
) => {
	// Tick branches
	for (const branch of tree.branches) {
		tickBranch(branch, delta);
	}

	if (Math.abs(tree.angle) >= 90) {
		tree.angle = (90 * tree.angle) / Math.abs(tree.angle);
		tree.speed = 0;
		tree.broken = true;
		gameOver();
		return;
	}

	let newSpeed = weight || 1;
	// Make sure the tree is always moving
	if (newSpeed == 0 && tree.angle !== 0) {
		newSpeed = tree.angle / Math.abs(tree.angle);
	}
	if (Math.abs(newSpeed) <= Math.abs(tree.angle) / 5) {
		newSpeed = ((newSpeed / Math.abs(newSpeed)) * Math.abs(tree.angle)) / 5;
	}
	const initialFallSpeed = 0.4;
	const finalFallSpeed = 4;
	if (tree.angle > limitAngle) {
		newSpeed =
			(((tree.angle - limitAngle) / (90 - limitAngle)) *
				(finalFallSpeed - initialFallSpeed) +
				initialFallSpeed) /
			birdSpeedFactor[tree.level - 1];
	}
	if (tree.angle < -limitAngle) {
		newSpeed =
			(((tree.angle + limitAngle) / (limitAngle - 90)) *
				(initialFallSpeed - finalFallSpeed) -
				initialFallSpeed) /
			birdSpeedFactor[tree.level - 1];
	}

	tree.speed = newSpeed * birdSpeedFactor[tree.level - 1];
	tree.angle += delta * tree.speed;
};
