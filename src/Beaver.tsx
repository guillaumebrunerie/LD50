import { Sprite } from "@pixi/react";
import { getFrame, getFrameMultiple } from "./Animation";
import type { Beaver as BeaverT } from "./beaverLogic";
import {
	BeaverAttack,
	BeaverRunCycle,
	BeaverTransition,
	WoodShavingsLoop,
} from "./assets";

export const Beaver = ({ beaver }: { beaver: BeaverT }) => {
	let texture;

	switch (beaver.state) {
		case "arriving":
			texture = getFrame(BeaverRunCycle, 20, beaver.lt);
			break;
		case "leaving":
		case "scared":
			texture = getFrameMultiple(
				BeaverTransition,
				25,
				BeaverRunCycle,
				20,
				beaver.lt,
			);
			// start = Animations.BeaverTransition;
			break;
		case "chopping":
			texture = getFrameMultiple(
				BeaverTransition,
				25,
				BeaverAttack,
				15,
				beaver.lt,
			);
			// start = Animations.BeaverTransition;
			break;
		case "hidden":
			return null;
	}

	return (
		<Sprite
			texture={texture}
			anchor={[0.5, 0]}
			scale={[beaver.direction, 1]}
			x={beaver.x * beaver.direction}
			y={-beaver.y}
		/>
	);
};

export const WoodShavings = ({ beaver }: { beaver: BeaverT }) => {
	if (beaver.state !== "chopping") {
		return null;
	}
	const texture = getFrame(WoodShavingsLoop, 20, beaver.lt);
	return <Sprite texture={texture} anchor={0.5} />;
};
