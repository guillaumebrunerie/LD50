import { Sprite } from "@pixi/react";
import { type Woodpecker as WoodpeckerT } from "./woodpeckerLogic";
import { observer } from "mobx-react-lite";
import { getFrame } from "./Animation";
import {
	WoodpeckerFlyingLoop,
	WoodpeckerKnockingLoop,
	WoodpeckerKnockingToFlying,
	WoodpeckerLand,
} from "./assets";

/*
hidden

arriving

(landing)
knocking

Q: is the transition between landing and knocking transient ui state or logic
state?

A1: Current time is logic state, so it would make sense for the animation to be
it too.

A2: It is just a single animation with a start and a loop, but not an actually
different state.

A3: Well, it can be logic state if, say, we need to wait for the start to finish
before actually changing the position. Plus, the Animation component is kind of
weird, it feels like bad composition.

(startingtoleave)
leaving
 */

export const Woodpecker = observer(
	({ woodpecker }: { woodpecker: WoodpeckerT }) => {
		const { state, position, flipped, lt } = woodpecker;

		if (state == "hidden") {
			return null;
		}

		const animation = {
			arriving: [WoodpeckerFlyingLoop, 20] as const,
			landing: [WoodpeckerLand, 30] as const,
			knocking: [WoodpeckerKnockingLoop, 20] as const,
			departing: [WoodpeckerKnockingToFlying, 30] as const,
			leaving: [WoodpeckerFlyingLoop, 20] as const,
		}[state];

		// let startAnim, loopAnim;
		// switch (state) {
		// 	case "hidden":
		// 		return null;
		// 	case "arriving":
		// 		startAnim = null;
		// 		loopAnim = "WoodpeckerFlyingLoop";
		// 		break;
		// 	case "knocking":
		// 		startAnim = "WoodpeckerLand";
		// 		loopAnim = "WoodpeckerKnockingLoop";
		// 		break;
		// 	case "leaving":
		// 		startAnim = "WoodpeckerKnockingToFlying";
		// 		loopAnim = "WoodpeckerFlyingLoop";
		// 		break;
		// }

		const texture = getFrame(animation[0], animation[1], lt);
		return (
			<Sprite
				texture={texture}
				key={state}
				anchor={[0, 0.5]}
				position={position}
				angle={woodpecker.game.tree.angle}
				scale={[flipped, 1]}
				cursor="pointer"
				eventMode="dynamic"
				//pointerdown={woodpecker.toggle}
				// pointerdown={action(() => toggleWoodpecker(woodpecker))}
			/>
		);
	},
);
Woodpecker.displayName = "Woodpecker";

// export class WoodpeckerController {
// 	////////////
// 	listeners = new Set<() => void>();
// 	forceUpdate = () => {
// 		this.listeners.forEach((listener) => listener());
// 	};
// 	useReactive = () => {
// 		const [, forceUpdate] = useReducer((x) => x + 1, 0);
// 		useEffect(() => {
// 			this.listeners.add(forceUpdate);
// 			return () => {
// 				this.listeners.delete(forceUpdate);
// 			};
// 		}, []);
// 	};
// 	////////////

// 	x = 0;
// 	y = 0;

// 	flipped = 1;

// 	constructor() {
// 		let flipped_ = this.flipped;
// 		Object.defineProperty(this, "flipped", {
// 			get: () => flipped_,
// 			set: (value) => {
// 				flipped_ = value;
// 				console.log("Update due to change in 'flipped'");
// 				this.forceUpdate();
// 			},
// 		});
// 	}

// 	angle = 0;
// 	beforePos = { x: 0, y: 0 };
// 	afterPos = { x: 0, y: 0 };
// 	timeout = Infinity;
// 	state = "knocking" as "hidden" | "arriving" | "knocking" | "leaving";

// 	callWoodpecker = () => {
// 		if (this.state != "hidden") {
// 			return;
// 		}
// 		window.setTimeout(() => {
// 			// Sounds.WoodpeckerFlappingWings.play();
// 		}, 200);
// 		this.timeout = arrivingDuration;
// 		this.state = "arriving";
// 		this.flipped = this.angle < 0 ? -1 : 1;
// 		this.beforePos = {
// 			x: this.flipped * 1000,
// 			y: -500 - 1000 * Math.random(),
// 		};
// 		this.afterPos = {
// 			x: -this.flipped * 1500,
// 			y: -500 - 1000 * Math.random(),
// 		};
// 	};

// 	scareWoodpecker = () => {
// 		if (this.state != "knocking") {
// 			return;
// 		}
// 		// Sounds.WoodpeckerKnocking.stop();
// 		// Sounds.WoodpeckerFlappingWings.play();
// 		this.timeout = leavingDuration;
// 		this.state = "leaving";
// 	};

// 	tick = (delta: number, treeAngle: number) => {
// 		const a = (this.angle * Math.PI) / 180;
// 		const relativePos = {
// 			x: -60,
// 			y: this.flipped == 1 ? -450 : -600,
// 		};

// 		const onTreePos = {
// 			x:
// 				this.flipped * relativePos.x * Math.cos(a) -
// 				relativePos.y * Math.sin(a),
// 			y:
// 				relativePos.y * Math.cos(a) +
// 				this.flipped * relativePos.x * Math.sin(a),
// 		};

// 		const deltaMS = delta * 16.67;
// 		this.timeout -= deltaMS;

// 		switch (this.state) {
// 			case "arriving": {
// 				const t = this.timeout / arrivingDuration;
// 				this.x = onTreePos.x + t * (this.beforePos.x - onTreePos.x);
// 				this.y = onTreePos.y + t * (this.beforePos.y - onTreePos.y);
// 				this.angle = (1 - t) * treeAngle;
// 				if (this.timeout < 0) {
// 					window.setTimeout(() => {
// 						// Sounds.WoodpeckerKnocking.play();
// 					}, 200);
// 					this.state = "knocking";
// 					this.timeout = knockingDuration;
// 				}
// 				break;
// 			}
// 			case "knocking": {
// 				this.x = onTreePos.x;
// 				this.y = onTreePos.y;
// 				this.angle = treeAngle;
// 				if (this.timeout == 0) {
// 					// Sounds.WoodpeckerKnocking.stop();
// 					// Sounds.WoodpeckerFlappingWings.play();
// 					this.state = "leaving";
// 					this.timeout = leavingDuration;
// 				}
// 				// if (
// 				// 	timeout <
// 				// 	knockingDuration - Animations["WoodpeckerLand"].duration
// 				// ) {
// 				// 	angle -= (flipped * deltaMS * strength) / 1000;
// 				// }
// 				break;
// 			}
// 			case "leaving": {
// 				const t = Math.min(
// 					1,
// 					(this.timeout +
// 						Animations["WoodpeckerKnockingToFlying"].duration) /
// 						leavingDuration,
// 				);
// 				this.x = this.afterPos.x + t * (onTreePos.x - this.afterPos.x);
// 				this.y = this.afterPos.y + t * (onTreePos.y - this.afterPos.y);
// 				this.angle = t * treeAngle;
// 				if (this.timeout === 0) {
// 					this.state = "hidden";
// 				}
// 			}
// 		}
// 	};

// 	toggle = () => {
// 		this.flipped = -this.flipped;
// 	};

// 	Woodpecker = () => {
// 		this.useReactive();
// 		// const { state, x, y, flipped, angle } = useTrack(this);
// 		// let startAnim, loopAnim;
// 		// switch (this.state) {
// 		// 	case "hidden":
// 		// 		return null;
// 		// 	case "arriving":
// 		// 		startAnim = null;
// 		// 		loopAnim = "WoodpeckerFlyingLoop";
// 		// 		break;
// 		// 	case "knocking":
// 		// 		startAnim = "WoodpeckerLand";
// 		// 		loopAnim = "WoodpeckerKnockingLoop";
// 		// 		break;
// 		// 	case "leaving":
// 		// 		startAnim = "WoodpeckerKnockingToFlying";
// 		// 		loopAnim = "WoodpeckerFlyingLoop";
// 		// 		break;
// 		// }

// 		return (
// 			<AnimatedSprite
// 				isPlaying
// 				key={this.state}
// 				// start={Object.values(WoodpeckerLand.textures)}
// 				textures={WoodpeckerFlyingLoop}
// 				anchor={[0, 0.5]}
// 				// loop={WoodpeckerFlyingLoop.animations.woodpecker}
// 				animationSpeed={20 / 60}
// 				x={this.x}
// 				y={this.y}
// 				angle={this.angle}
// 				scale={[this.flipped, 1]}
// 				cursor="pointer"
// 				eventMode="dynamic"
// 				onpointerdown={this.toggle}
// 			/>
// 		);
// 	};
// }
