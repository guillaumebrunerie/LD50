import { action } from "mobx";

import { newTree, tickTree } from "./treeLogic";
import {
	isBirdTooClose,
	newBird,
	removeBird,
	tickBird,
	type Bird,
} from "./birdsLogic";
import { randomDestination, type Point } from "./util";
import {
	findBranchPosition,
	isBranchOnSide,
	pickRandomBranchBySide,
} from "./branchesLogic";
import { newBeaver, tickBeaver } from "./beaverLogic";
import { BirdFly, ChirpBig, ChirpMedium, ChirpSmall } from "./assets";

export const newGame = (isGameOver = false) => ({
	score: 0,
	lt: 0,
	isGameOver,
	woodpecker: null, //new Woodpecker(),
	tree: newTree(isGameOver ? -90 : 0),
	birds: [] as Bird[], //new Birds(),
	beaver: newBeaver(),
});

export type Game = ReturnType<typeof newGame>;

export const startGame = (game: Game) => {
	const timeout1 = setTimeout(
		action(() => {
			addBird(game, 1);
			addBird(game, -1);
		}),
		1000,
	);

	const timeout2 = setTimeout(
		action(() => {
			addBird(game, 1);
			addBird(game, -1);
		}),
		1500,
	);

	const interval = setInterval(
		action(() => {
			if (game.isGameOver) {
				return;
			}
			updateBirds(game);
		}),
		1000,
	);

	return () => {
		clearTimeout(timeout1);
		clearTimeout(timeout2);
		clearInterval(interval);
	};
};

const birdWeight = { Small: 1, Medium: 2, Big: 3 };
const branchWeight = 2;

const currentWeight = (game: Game) => {
	let weight = 0;

	for (const bird of game.birds) {
		if (bird.state != "standing") {
			continue;
		}
		if (bird.position.x > 0) {
			weight += birdWeight[bird.size];
		} else {
			weight -= birdWeight[bird.size];
		}
	}

	const leftBranchCount = game.tree.branches.filter((b) =>
		isBranchOnSide(b, -1),
	).length;
	const rightBranchCount = game.tree.branches.filter((b) =>
		isBranchOnSide(b, 1),
	).length;
	weight += branchWeight * (rightBranchCount - leftBranchCount);
	if (leftBranchCount == 0) {
		weight += 7;
	}
	if (rightBranchCount == 0) {
		weight -= 7;
	}
	if (leftBranchCount == 0 && rightBranchCount == 0) {
		weight += (game.tree.angle / Math.abs(game.tree.angle)) * 15;
	}

	// return this.branches.currentWeight();
	// // // Hive weight
	// // if (beeHive.state === "attached") {
	// // 	weight -= beeHiveWeight;
	// // }
	// // return weight;

	return weight;
};

const hasBirdTooClose = (game: Game, position: Point) => {
	return game.birds.some((bird) => isBirdTooClose(bird, position));
};

const findNewBirdPosition = (game: Game, side = 0) => {
	for (let tries = 0; tries < 100; tries++) {
		const branch = pickRandomBranchBySide(game.tree.branches, side);
		if (!branch) {
			break;
		}

		const position = findBranchPosition(branch);
		if (hasBirdTooClose(game, position)) {
			continue;
		}

		return { position, branch };
	}
	return null;
};

export const tickGame = (game: Game, gameOver: () => void, delta: number) => {
	game.lt += (delta * 1000) / 60;
	tickTree(game.tree, currentWeight(game), gameOver, delta);
	tickBeaver(game.beaver, game, delta);
	// tickWoodpecker(game.woodpecker, delta);
	for (const bird of game.birds) {
		tickBird(bird, game, delta);
	}
	game.birds = game.birds.filter(
		(bird) => bird.state != "standing" || bird.branch != -1,
	);
	if (game.isGameOver) {
		return;
	}
	game.score += delta / 60;
};

const addBird = (game: Game, side: -1 | 0 | 1 = 0, pickBestSide = false) => {
	if (pickBestSide) {
		const weight = currentWeight(game);
		if (weight < 0) {
			side = 1;
		} else if (weight > 0) {
			side = -1;
		}
	}

	const size = (["Small", "Medium", "Big"] as const)[
		Math.floor(Math.random() * 3)
	];
	const angle = game.tree.angle;
	const dest = findNewBirdPosition(game, side);
	if (!dest) {
		side = Math.random() < 0.5 ? -1 : 1;
		const from = randomDestination(angle, side);
		const to = randomDestination(angle, -side);

		game.birds.push(newBird(size, from, to, -1, true));
		return;
	}
	const Chirp = {
		Small: ChirpSmall,
		Medium: ChirpMedium,
		Big: ChirpBig,
	}[size];
	void Chirp.play();
	const from = randomDestination(
		angle,
		dest.position.x / Math.abs(dest.position.x),
	);
	game.birds.push(newBird(size, from, dest.position, dest.branch.id));
};

const removeRandomBird = (game: Game) => {
	const standingBirds = game.birds.filter((bird) => bird.state == "standing");
	if (standingBirds.length == 0) {
		return;
	}
	const index = Math.floor(Math.random() * standingBirds.length);
	const bird = game.birds[index];
	removeBird(bird, game.tree.angle);
};

// Probabilities of birds arriving/leaving depending on the current number of
// birds.
const birdProbabilities = [
	{ in: 1, out: 0 }, // 0
	{ in: 1, out: 0 }, // 1
	{ in: 1, out: 0 }, // 2
	{ in: 1, out: 0.2 }, // 3
	{ in: 0.7, out: 0.3 }, // 4
	{ in: 0.5, out: 0.5 }, // 5
	{ in: 0.3, out: 0.7 }, // 6
	{ in: 0.2, out: 1 }, // 7
	{ in: 0.1, out: 1 }, // 8+
];

// Function that checks whether to add or remove a bird
const updateBirds = (game: Game) => {
	const data =
		birdProbabilities[
			Math.min(game.birds.length, birdProbabilities.length - 1)
		];
	const birdLeaves = Math.random() < data.out;
	if (birdLeaves) {
		removeRandomBird(game);
	}
	const newBird = Math.random() < data.in;
	if (newBird) {
		addBird(game);
	}
};

export const scareBirdsOnBranch = (game: Game, branchId: number) => {
	game.birds.forEach((bird) => {
		if (bird.branch === branchId) {
			removeBird(bird, game.tree.angle);
		}
	});
};

// const scareAllBirds = (game: Game) => {
// 	game.birds.forEach((bird) => {
// 		removeBird(bird, game.tree.angle);
// 	});
// };

export const flipBird = (bird: Bird, game: Game) => {
	// return;
	void BirdFly.play();
	const newPosition = findNewBirdPosition(game, -bird.position.x);
	if (!newPosition) {
		removeBird(bird, game.tree.angle, -1);
		return;
	}
	bird.dest = newPosition.position;
	bird.destBranch = newPosition.branch.id;
	bird.state = "flying";
};
