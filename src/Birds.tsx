import { observer } from "mobx-react-lite";
import { type Bird as BirdT } from "./birdsLogic";
import { flipBird, type Game as GameT } from "./gameLogic";
import { getFrame } from "./Animation";
import { Sprite } from "@pixi/react";
import { Circle } from "./Circle";
import { action } from "mobx";
import {
	BirdFlyingLoopBig,
	BirdFlyingLoopMedium,
	BirdFlyingLoopSmall,
	BirdLandBig,
	BirdLandMedium,
	BirdLandSmall,
} from "./assets";

const anchorY = 0.75;

const Bird = observer(
	({ game, bird, angle }: { game: GameT; bird: BirdT; angle: number }) => {
		const { state, size, position, lt } = bird;
		const hitboxSize = {
			Small: 50,
			Medium: 60,
			Big: 65,
		}[size];
		const hitboxOffsetY = {
			Small: 40,
			Medium: 55,
			Big: 45,
		}[size];
		const BirdFlyingLoop = {
			Small: BirdFlyingLoopSmall,
			Medium: BirdFlyingLoopMedium,
			Big: BirdFlyingLoopBig,
		}[size];
		const BirdLand = {
			Small: BirdLandSmall,
			Medium: BirdLandMedium,
			Big: BirdLandBig,
		}[size];

		if (state === "flying" || state === "leaving") {
			return (
				<Sprite
					texture={getFrame(BirdFlyingLoop, 25, lt)}
					anchor={[0.5, anchorY]}
					x={position.x}
					y={position.y}
					angle={angle}
				/>
			);
		} else {
			return (
				<>
					<Sprite
						texture={getFrame(BirdLand, 25, lt, "hold")}
						anchor={[0.5, anchorY]}
						x={position.x}
						y={position.y}
						angle={angle}
					/>
					<Circle
						x={position.x}
						y={position.y - hitboxOffsetY}
						alpha={0.001}
						radius={hitboxSize}
						eventMode="dynamic"
						cursor="pointer"
						// pointerdown={BirdT.flip(bird)}
						pointerdown={action(() => flipBird(bird, game))}
					/>
				</>
			);
		}
	},
);
Bird.displayName = "Bird";

export const Birds = observer(
	({
		game,
		birds,
		treeAngle,
	}: {
		game: GameT;
		birds: BirdT[];
		treeAngle: number;
	}) => {
		return birds.map((bird, i) => {
			return <Bird key={i} game={game} bird={bird} angle={-treeAngle} />;
		});
	},
);
Birds.displayName = "Birds";
