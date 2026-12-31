import {
	BeaverAteTree,
	BeaverEatsTree,
	BeaverEnters,
	BeaverScared,
} from "./assets";
import type { Game } from "./gameLogic";
import { move } from "./move";
import { chopTree } from "./treeLogic";

const beaverSpeed = 0.5;
const choppingTime = 4000;
const waitingTime = 12000;
const beaverY = 180;
const beaverX = 110;

export const newBeaver = () => ({
	lt: 0,
	state: "hidden",
	direction: -1,
	x: 500,
	y: beaverY,
	dest: { x: beaverX, y: beaverY },
	timeout: waitingTime,
});

export type Beaver = ReturnType<typeof newBeaver>;

export const tickBeaver = (beaver: Beaver, game: Game, delta: number) => {
	const deltaMS = delta * 16.67;
	beaver.lt += deltaMS;
	if (!game.isGameOver && beaver.timeout > deltaMS) {
		beaver.timeout -= deltaMS;
		return;
	}
	switch (beaver.state) {
		case "hidden": {
			if (!game.isGameOver) {
				const direction = Math.random() > 0.5 ? -1 : 1;
				void BeaverEnters.play();
				beaver.state = "arriving";
				beaver.direction = direction;
				beaver.x = 500;
				beaver.y = beaverY;
				beaver.dest = { x: beaverX, y: beaverY };
				beaver.timeout = 0;
				beaver.lt = 0;
			}
			break;
		}
		case "chopping": {
			if (!game.isGameOver && game.tree.level < 5) {
				chopTree(game.tree);
			}
			void BeaverAteTree.play();
			beaver.state = "leaving";
			beaver.dest = { x: -500, y: beaverY };
			beaver.timeout = 0;
			beaver.lt = 0;
			break;
		}
		case "scared":
		case "leaving":
		case "arriving": {
			const { arrived, position } = move(
				beaver,
				beaver.dest,
				deltaMS,
				beaver.state == "scared" ? 3 * beaverSpeed : beaverSpeed,
			);
			if (arrived) {
				beaver.state =
					beaver.state == "arriving" ? "chopping" : "hidden";
				beaver.timeout =
					beaver.state == "arriving" ? choppingTime : waitingTime;
				beaver.x = position.x;
				beaver.y = position.y;
				beaver.lt = 0;
				if (beaver.state === "chopping") {
					void BeaverEatsTree.play();
				}
			} else {
				beaver.x = position.x;
				beaver.y = position.y;
			}
			break;
		}
	}
};

const minTimeoutScaredBeaver = 1000;
export const scareBeaver = (beaver: Beaver) => {
	switch (beaver.state) {
		case "hidden":
			beaver.timeout = Math.max(beaver.timeout, minTimeoutScaredBeaver);
			break;
		case "chopping":
		case "leaving":
		case "arriving":
			void BeaverScared.play();
			beaver.state = "scared";
			beaver.dest = { x: -500, y: beaverY };
			beaver.timeout = 0;
			break;
	}
};

// 	const treeHealth =
// 		beaver.state === "chopping" ? beaver.timeout / choppingTime : 1;

// 	return { beaver, scareBeaver, treeHealth };
// }
