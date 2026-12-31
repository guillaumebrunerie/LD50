// The initial state

import { produce, unwrap } from "solid-js/store";
import { useStore } from "./gameState";
import { useApp } from "solid-pixi-js";

const pickBranchAngles = (up = false) => {
	const getAngle = () => (Math.random() > 0.5 ? -1 : 1) * (20 + Math.random() * 30);
	const angle1 = up ? -Math.abs(getAngle()) : getAngle();
	const deltaAngle = Math.abs(getAngle());
	const angle2 = angle1 > 0 ? angle1 - deltaAngle : angle1 + deltaAngle;
	return {angle1, angle2};
}

export type BranchType = {
	x: number,
	y: number,
	originalX: number,
	originalY: number,
	flip: boolean,
	state: "attached" | "dropping" | "crashing" | "gone",
	type: "A" | "B" | "C",
	angle1: number,
	angle2: number,
}

const makeBranch = ({y, flip, forceUp, type}: {
	y: number,
	flip: boolean,
	forceUp: boolean,
	type: BranchType["type"],
}): BranchType => ({
	x: 36,
	y,
	originalX: 36,
	originalY: y,
	flip,
	state: "attached",
	type,
	...pickBranchAngles(forceUp),
})

export type BirdType = {
	state: "flying" | "leaving" | "sitting",
	x: number,
	y: number,
	size: "Small" | "Medium" | "Big",
	dest?: {x: number, y: number, branch?: BranchType},
	branch?: BranchType,
}

export const initialState = {
	gameOver: false,
	tree: {
		isBroken: false,
		level: 1,
		health: 1,
		angle: 0.01,
		speed: 0,
	},
	branches: [
		makeBranch({y: -300,  flip: false, forceUp: true,  type: "A"}),
		makeBranch({y: -450,  flip: true,  forceUp: true,  type: "B"}),
		makeBranch({y: -600,  flip: false, forceUp: false, type: "C"}),
		makeBranch({y: -750,  flip: true,  forceUp: false, type: "A"}),
		makeBranch({y: -900,  flip: false, forceUp: false, type: "B"}),
		makeBranch({y: -1050, flip: true,  forceUp: false, type: "C"}),
	],
	birds: [{state: "sitting", x: 0, y: 0, size: "Small"}] as BirdType[],
}

export type GameState = typeof initialState;

////////

const branchWeight = 2;
const beeHiveWeight = 1;
const birdWeight = {"Small": 1, "Medium": 2, "Big": 3};

export const equals = <T>(originalValue: T) => (value: T) => value == unwrap(originalValue);

const move = (
	from: {x: number, y: number},
	to: {x: number, y: number},
	delta: number,
	speed: number,
) => {
	if (from.x === to.x && from.y === to.y) {
		return {arrived: true, x: from.x, y: from.y};
	}
	const deltaX = to.x - from.x;
	const deltaY = to.y - from.y;
	const dist = delta * speed;
	const totalDist = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
	if (dist >= totalDist) {
		return {arrived: true, x: to.x, y: to.y};
	}
	return {
		arrived: false,
		x: from.x + dist / totalDist * deltaX,
		y: from.y + dist / totalDist * deltaY,
	};
}

const birdSpeed = 15;

export const useBirds = () => {
	const [state, setState] = useStore();
	const app = useApp();

	const birds = () => state.birds;

	const flyBird = (bird: BirdType) => (delta: number) => {
		if (!bird.dest) {
			return;
		}
		const {arrived, x, y} = move(bird, bird.dest, delta, birdSpeed);
		if (arrived) {
			if (bird.dest.branch && !state.branches.some(b => b === bird.dest?.branch && b.state == "attached")) {
				removeBird(bird);
			} else {
				setState("birds", equals(bird), {
					x,
					y,
					branch: bird.dest.branch,
					state: "sitting",
				})
			}
		} else {
			setState("birds", equals(bird), {
				x,
				y,
			});
		}
	}

	const randomDestination = (angle: number, dir: number) => {
		const a = angle * Math.PI/180;
		const x = dir * (500 + Math.random() * 100);
		const y = -800 - 400 * Math.random();
		return {x: x * Math.cos(a) + y * Math.sin(a), y: - x * Math.sin(a) + y * Math.cos(a) }
	};

	const scareAllBirds = () => {
		birds().forEach(bird => removeBird(bird));
	}

	const removeRandomBird = () => {
		const sittingBirds = birds().filter(bird => bird.state == "sitting");
		if (sittingBirds.length == 0) {
			return;
		}
		const index = Math.floor(Math.random() * sittingBirds.length);
		removeBird(sittingBirds[index]);
	}

	const removeBird = (bird: BirdType, dirFactor = 1) => {
		// Sounds["Chirp" + bird.size].play();
		setState("birds", equals(bird), {
			state: "leaving",
			dest: randomDestination(bird.x / Math.abs(bird.x) * dirFactor),
		});
	}

	const scareBirdsOnBranch = (branch: BranchType) => {
		birds().forEach(bird => {
			if (bird.branch === branch) {
				removeBird(bird);
			}
		});
	}

	const bestSide = () => {
		const weight = currentWeight();
		if (weight < 0) {
			return 1;
		} else if (weight > 0) {
			return -1;
		} else {
			return;
		}
	}

	const addBird = (findPosition: () => {x: number, y: number, branch: BranchType} | null) => {
		const size = (["Small", "Medium", "Big"] as const)[Math.floor(Math.random() * 3)];

		const dest = findPosition()
		let newBird: BirdType;
		if (!dest) {
			let side = Math.random() < 0.5 ? -1 : 1;
			newBird = {
				size,
				...randomDestination(side),
				dest: randomDestination(-side),
				state: "leaving",
			}
		} else {
			// Sounds["Chirp" + size].play();
			newBird = {
				size,
				...randomDestination(dest.x / Math.abs(dest.x)),
				dest,
				state: "flying",
			}
		}
		setState("birds", {}, newBird);

		app.ticker.add(flyBird(newBird));
	};

	const addInitialBirds = () => {
		const {findPosition} = useBranches();
		const {birds} = useBirds();
		setTimeout(() => {
			addBird(() => findPosition(birds(), 1));
			addBird(() => findPosition(birds(), -1));
		}, 1000);
		setTimeout(() => {
			addBird(() => findPosition(birds(), 1));
			addBird(() => findPosition(birds(), -1));
		}, 1500);
	};

	const flipBird = (bird: BirdType) => {
		const {findPosition} = useBranches();
		// Sounds.BirdFly.play();
		const newPosition = findPosition(birds(), -bird.x);
		if (!newPosition) {
			removeBird(bird, -1);
			return;
		}
		setState("birds", equals(bird), {
			dest: newPosition,
			state: "flying",
		});
	};

	return {birds, flipBird, addInitialBirds, scareAllBirds, scareBirdsOnBranch};
}

const birdSpeedFactor = [0.015, 0.03, 0.045, 0.06, 0.075];
const limitAngle = 25; // Max angle before the game is lost

export const useTree = () => {
	const [state, setState] = useStore();
	const app = useApp();

	const angle = () => state.tree.angle;
	const isBroken = () => state.tree.isBroken;
	const level = () => state.tree.level;
	const health = () => state.tree.health;
	const speed = () => state.tree.speed;

	const currentWeight = () => {
		let weight = 0;
		// Birds weight
		// birds.filter(b => b.state === "standing").forEach(b => {
		// 	if (b.x > 0) {
		// 		weight += birdWeight[b.size];
		// 	} else {
		// 		weight -= birdWeight[b.size];
		// 	}
		// });

		// Branch weight
		const leftBranches = state.branches.filter(b => b.state === "attached" && b.flip).length;
		const rightBranches = state.branches.filter(b => b.state === "attached" && !b.flip).length;
		weight += branchWeight * (rightBranches - leftBranches);
		if (leftBranches == 0) weight += 7;
		if (rightBranches == 0) weight -= 7;
		if (leftBranches == 0 && rightBranches == 0) weight += state.tree.angle / Math.abs(state.tree.angle) * 15;

		// // Hive weight
		// if (beeHive.state === "attached") {
		// 	weight -= beeHiveWeight;
		// }

		return weight;
	}

	const start = () => {
		const tick = (delta: number) => {
			let newSpeed = currentWeight();

			if (Math.abs(angle()) >= 90) {
				setState(produce((state) => {
					state.tree.angle = 90 * angle() / Math.abs(angle());
					state.tree.speed = 0;
					state.tree.isBroken = true;
					state.gameOver = true;
				}));
				app.ticker.remove(tick);
				return;
			}

			// Make sure the tree is always moving
			if (newSpeed == 0 && angle() !== 0) {
				newSpeed = angle() / Math.abs(angle());
			}
			if (Math.abs(newSpeed) <= Math.abs(angle()) / 5) {
				newSpeed = newSpeed / Math.abs(newSpeed) * Math.abs(angle()) / 5;
			}
			const initialFallSpeed = 0.4;
			const finalFallSpeed = 4;
			if (angle() > limitAngle) {
				newSpeed = ((angle() - limitAngle) / (90 - limitAngle) * (finalFallSpeed - initialFallSpeed) + initialFallSpeed) / birdSpeedFactor[level() - 1];
			}
			if (angle() < -limitAngle) {
				newSpeed = ((angle() + limitAngle) / (limitAngle - 90) * (initialFallSpeed - finalFallSpeed) - initialFallSpeed) / birdSpeedFactor[level() - 1];
			}

			setState(produce((state) => {
				state.tree.speed = newSpeed * birdSpeedFactor[level() - 1];
				state.tree.angle = angle() + delta * speed();
			}));
		}
		app.ticker.add(tick);
	}

	return {angle, isBroken, level, health, speed, start, currentWeight};
}

const branchDropY = 60;
const birdDistanceSquared = 50*50;

export const branchDeltaX2 = 9;
export const branchDeltaY3 = {
	"A": -7,
	"B": 3,
	"C": -6,
};
export const branchLength2 = {
	"A": 150,
	"B": 140,
	"C": 125,
}
export const branchLength3 = {
	"A": 170,
	"B": 150,
	"C": 150,
}
export const anchors3: {[Key in "A" | "B" | "C"]: [number, number]} = {
	"A": [0.07, 0.8],
	"B": [0.06, 0.5],
	"C": [0.08, 0.5],
};

export const useBranches = () => {
	const [state, setState] = useStore();
	const app = useApp();

	const branches = () => state.branches;

	const breakBranch = (branch: BranchType) => {
		const angle = state.tree.angle;
		const a = angle * Math.PI/180;
		const origX = branch.x * (branch.flip ? -1 : 1);
		const origY = branch.y;

		// scareBirds(id);
		// Sounds.BranchBreaks.play();

		// if (id === 2) {
		// 	dropBeeHive();
		// }

		setState("branches", equals(branch), {
			state: "dropping",
			x: (origX * Math.cos(a) - origY * Math.sin(a)) * (branch.flip ? -1 : 1),
			y: origY * Math.cos(a) + origX * Math.sin(a),
			angle1: branch.angle1 + (branch.flip ? -1 : 1) * angle,
			angle2: branch.angle2 + (branch.flip ? -1 : 1) * angle,
		});

		const tick = (delta: number) => {
			const dropped = branch.y > branchDropY;
			if (dropped) {
				setState(
					"branches", equals(branch), {
						state: "crashing",
						y: branchDropY,
					}
				);
				app.ticker.remove(tick);
				// Sounds.BranchDrops.play();
				// scareBeaver();
			} else {
				setState(
					"branches", equals(branch), {
						y: branch.y + 40 * delta,
					}
				);
			}
		};
		app.ticker.add(tick);
	}

	const removeBranch = (branch: BranchType) => {
		setState(
			"branches", equals(branch), {
				state: "gone",
			}
		);
	}

	const findPosition = (
		birds: BirdType[],
		sign = 0,
	): {x: number, y: number, branch: BranchType} | null => {
		let availableBranches = branches().filter(branch => branch.state == "attached");
		if (sign > 0) {
			availableBranches = availableBranches.filter(branch => !branch.flip);
		} else if (sign < 0) {
			availableBranches = availableBranches.filter(branch => branch.flip);
		}

		if (availableBranches.length == 0) {
			return null;
		}

		let tries = 0;
		do {
			const branch = availableBranches[Math.floor(Math.random() * availableBranches.length)];
			const {type, x:bx, y:by, angle1, angle2, flip} = branch;

			const leftX = bx;
			const leftY = by;

			const middleX = leftX + branchLength2[type] * Math.cos(angle1 * Math.PI/180) - branchDeltaY3[type] * Math.sin(angle1 * Math.PI/180);
			const middleY = leftY + branchLength2[type] * Math.sin(angle1 * Math.PI/180) + branchDeltaY3[type] * Math.cos(angle1 * Math.PI/180);

			let x: number, y: number;
			const t = Math.random();
			if (t < 0.5) {
				x = (flip ? -1 : 1) * (leftX + t * 2 * Math.cos(angle1 * Math.PI/180) * branchLength2[type]);
				y = leftY + t * 2 * Math.sin(angle1 * Math.PI/180) * branchLength2[type];
			} else {
				x = (flip ? -1 : 1) * (middleX + (t - 0.5) * 2 * Math.cos(angle2 * Math.PI/180) * branchLength3[type]);
				y = middleY + (t - 0.5) * 2 * Math.sin(angle2 * Math.PI/180) * branchLength3[type];
			}

			const birdPositions = birds.flatMap(bird => (
				bird.state === "sitting" ? [bird] :
					(bird.state === "flying" && bird.dest) ? [bird.dest] :
					bird.state === "leaving" ? [] : []
			));

			if (birdPositions.every(pos => Math.pow(pos.x - x, 2) + Math.pow(pos.y - y, 2) >= birdDistanceSquared)) {
				return {x, y, branch};
			}
			tries++;
		} while (tries <= 100);
		return null;
	};

	return {branches, breakBranch, removeBranch, findPosition};
}
