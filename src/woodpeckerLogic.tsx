import { makeAutoObservable } from "mobx";
import type { Game } from "./gameLogic";
import { WoodpeckerFlappingWings } from "./assets";

const arrivingDuration = 700;
// const knockingDuration = 4000;
// const leavingDuration = 1000;

export class Woodpecker {
	position = { x: 0, y: 0 };
	flipped = 1;
	beforePos = { x: 0, y: 0 };
	afterPos = { x: 0, y: 0 };
	timeout = Infinity;
	state: "hidden" | "arriving" | "knocking" | "leaving" = "hidden";
	lt = 0;

	constructor(public game: Game) {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	tick(delta: number) {
		this.lt += (delta * 1000) / 60;
	}

	call() {
		if (this.state != "hidden") {
			return;
		}
		window.setTimeout(() => {
			void WoodpeckerFlappingWings.play();
		}, 200);
		this.timeout = arrivingDuration;
		this.state = "arriving";
		this.flipped = this.position.x < 0 ? -1 : 1;
		this.beforePos = {
			x: this.flipped * 1000,
			y: -500 - 1000 * Math.random(),
		};
		this.afterPos = {
			x: -this.flipped * 1500,
			y: -500 - 1000 * Math.random(),
		};
	}

	toggle() {
		this.flipped *= -1;
	}
}

// export const newWoodpecker = () => ({
// 	x: 0,
// 	y: 0,
// 	flipped: 1,
// 	angle: 0,
// 	beforePos: { x: 0, y: 0 },
// 	afterPos: { x: 0, y: 0 },
// 	timeout: Infinity,
// 	state: "hidden" as "hidden" | "arriving" | "knocking" | "leaving",
// 	lt: 0,
// });

// export type WoodpeckerProps = ReturnType<typeof newWoodpecker>;

// export const tickWoodpecker = (woodpecker: WoodpeckerProps, delta: number) => {
// 	woodpecker.lt += (delta * 1000) / 60;
// };

// export const callWoodpecker = (woodpecker: WoodpeckerProps) => {
// 	if (woodpecker.state != "hidden") {
// 		return;
// 	}
// 	window.setTimeout(() => {
// 		Sounds.WoodpeckerFlappingWings.play();
// 	}, 200);
// 	woodpecker.timeout = arrivingDuration;
// 	woodpecker.state = "arriving";
// 	woodpecker.flipped = woodpecker.angle < 0 ? -1 : 1;
// 	woodpecker.beforePos = {
// 		x: woodpecker.flipped * 1000,
// 		y: -500 - 1000 * Math.random(),
// 	};
// 	woodpecker.afterPos = {
// 		x: -woodpecker.flipped * 1500,
// 		y: -500 - 1000 * Math.random(),
// 	};
// };

// export const toggleWoodpecker = (woodpecker: WoodpeckerProps) => {
// 	woodpecker.flipped *= -1;
// };
