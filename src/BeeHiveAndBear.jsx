import * as React from "react";
import {Textures, Animations, Sounds} from "./Loader";
import {Sprite} from "react-pixi-fiber/index.js";
import AnimatedSprite from "./components/AnimatedSprite";
import useTicker from "./hooks/useTicker";

const anchorYRespawn = 0.18;

export const BeeHiveAttached = ({beeHive: {state, x, y}, onClick, ...props}) => {
	switch (state) {
		case "attached":
			return <Sprite texture={Textures.BeeHive} anchor={[0.5, 0]} buttonMode={!!onClick} interactive={!!onClick} pointerdown={onClick} x={x} y={y} {...props}/>;
		case "regenerating":
			return <AnimatedSprite start={Animations["BeehiveRespawn"]} anchor={[0.5, anchorYRespawn]} x={x} y={y} {...props}/>;
		default:
			return null;
	}
}

export const BeeHiveDetached = ({beeHive: {state, x, y}, ...props}) => {
	switch (state) {
		case "falling":
			return <AnimatedSprite key={1} start={Animations["BeeHive_Start"]} anchor={[0.5, 0]} loop={Textures.BeeHiveLoop} x={x} y={y} {...props}/>;
		case "fallen":
			return <AnimatedSprite key={2} start={Animations["BeeHive_End"]} anchor={[0.5, 0]} x={x} y={y} {...props}/>;
		default:
			return null;
	}
}

const bearGrabFrame = 9;
const bearReleaseFrame = 18;
const bearFps = 15;

const bearAppearDuration = bearGrabFrame * 1000 / bearFps;
const bearStraightenDuration = (bearReleaseFrame - bearGrabFrame) * 1000 / bearFps;
const bearDisappearDuration = (25 - bearReleaseFrame) * 1000 / bearFps;

const bearY = -350;

const Bear = ({anim, beeHive: {flipped, state}}) => {
	if (!["fallen", "grabbing", "disappearing"].includes(state)) {
		return null;
	}

	return (
		<AnimatedSprite
			start={Animations[anim]}
			anchor={[0.5, 0.5]}
			scale={[flipped ? -1 : 1, 1]}
			x={0}
			y={bearY}
		/>
	)
}

export const BearBack = (props) => <Bear anim={"TheBear_Back"} {...props}/>;
export const BearFront = (props) => <Bear anim={"TheBear_Front"} {...props}/>;

export const Bee = ({beeHive: {state, beeX: x, beeY: y, direction, beeAngle: angle}, regenerateBeeHive, isGameOver}) => {
	switch (state) {
		case "beeFlying":
			return (
				<AnimatedSprite
					key={1}
					loop={Animations["BeeFlyingLoop"]}
					anchor={0.5}
					x={x}
					y={y}
					scale={[direction * 0.4, 0.4]}
					angle={angle}
					buttonMode interactive pointerdown={isGameOver ? () => {} : regenerateBeeHive}
				/>
			)
		case "regenerating":
			return (
				<AnimatedSprite
					key={2}
					start={Animations["BeeOnClick"]}
					anchor={0.5}
					x={x}
					y={y}
					scale={[direction * 0.4, 0.4]}
					angle={angle}
				/>
			)
		default:
			return null;
	}
}

const computeHivePosition = (branch) => {
	const a = branch.angle1 * Math.PI/180;
	const distance = 100;
	const x = - (branch.x + Math.cos(a) * distance);
	const y = branch.y + Math.sin(a) * distance;
	return {x, y}
}

const beeAppearTimeout = 5000;
const beeFlyingDuration = 1000;
const beeXMin = -500;
const beeXMax = 500;
const beeYMin = -1000;
const beeYMax = -300;
const beeLoops = 0.5;

const computeBeePosition = (t, offset, direction) => {
	// Between 0 and 1
	const x = (beeXMax - t * (beeXMax - beeXMin)) * direction;
	const u = t * Math.PI * 2 * beeLoops + offset * Math.PI * 2;
	const y = (beeYMax + beeYMin) / 2 + (beeYMax - beeYMin) / 2 * Math.sin(u);
	const angle = Math.atan2(350 * 3 * Math.cos(u) * direction, -1000) * 180 / Math.PI + 180;
	return {x, y, angle};
}

export const useBeeHiveAndBear = ({branches, scareAllBirds, scareBeaver, setSpeed, angle, setAngle, isGameOver}) => {
	const hiveBranch = branches.find(branch => branch.id === 2);
	const beeHiveAcceleration = 0;
	const [beeHive, setBeeHive] = React.useState(() => {
		return {state: "attached", ...computeHivePosition(hiveBranch), speed: 0, timeout: 0, angle: 0}
	});

	const dropBeeHive = () => {
		if (beeHive.state !== "attached") {
			return;
		}

		const a = angle * Math.PI/180;
		const x = beeHive.x * Math.cos(a) - beeHive.y * Math.sin(a);
		const y = beeHive.y * Math.cos(a) + beeHive.x * Math.sin(a);

		Sounds.BeeHiveReleased.play();
		setBeeHive(beeHive => ({...beeHive, state: "falling", x, y, speed: 30}));
	}

	const beeHiveLimitY = -140;
	const beeHiveFallenY = -50;

	useTicker(delta => {
		const deltaMS = delta * 16.67;
		if (!hiveBranch && (beeHive.state === "beeFlying" || beeHive.state === "regenerating")) {
			setBeeHive(hive => ({...hive, state: "gone", timeout: beeAppearTimeout}));
			return;
		}
		if (beeHive.state === "falling" && beeHive.y >= beeHiveLimitY) {
			Sounds.BeeHiveDrops.play();
			Sounds.Bear.play();
			setBeeHive(beeHive => ({...beeHive, state: "fallen", y: beeHiveFallenY, timeout: bearAppearDuration, flipped: angle < 0}))
			scareAllBirds();
			scareBeaver();
		} else if (beeHive.state == "falling") {
			setBeeHive(beeHive => ({...beeHive, speed: beeHive.speed + beeHiveAcceleration, y: beeHive.y + beeHive.speed * delta}));
		} else if (beeHive.state == "fallen") {
			const timeout = beeHive.timeout - deltaMS;
			if (timeout > 0) {
				setBeeHive(beeHive => ({...beeHive, timeout}));
			} else {
				setBeeHive(beeHive => ({...beeHive, state: "grabbing", angle, timeout: bearStraightenDuration}));
			}
		} else if (beeHive.state == "grabbing") {
			const timeout = beeHive.timeout - deltaMS;
			if (timeout > 0) {
				setSpeed(0);
				setAngle(timeout / bearStraightenDuration * beeHive.angle);
				setBeeHive(beeHive => ({...beeHive, timeout}));
			} else {
				setBeeHive(beeHive => ({...beeHive, state: "disappearing", timeout: bearDisappearDuration}));
			}
		} else if (beeHive.state == "disappearing") {
			const timeout = beeHive.timeout - deltaMS;
			if (timeout > 0) {
				setBeeHive(beeHive => ({...beeHive, timeout}));
			} else {
				setBeeHive(beeHive => ({...beeHive, state: "gone", timeout: beeAppearTimeout}));
			}
		} else if (beeHive.state == "gone") {
			const timeout = beeHive.timeout - deltaMS;
			if (timeout > 0) {
				setBeeHive(beeHive => ({...beeHive, timeout}));
			} else if (!isGameOver && hiveBranch) {
				setBeeHive(beeHive => ({...beeHive, state: "beeFlying", timeout: beeFlyingDuration, beeX: -Infinity, beeY: -Infinity, offset: Math.random(), direction: Math.random() > 0.5 ? 1 : -1}));
			}
		} else if (beeHive.state == "beeFlying") {
			const timeout = beeHive.timeout - deltaMS;
			if (timeout > 0) {
				const {x, y, angle} = computeBeePosition(timeout / beeFlyingDuration, beeHive.offset, beeHive.direction);
				setBeeHive(beeHive => ({...beeHive, timeout, beeX: x, beeY: y, beeAngle: angle}));
			} else {
				setBeeHive(beeHive => ({...beeHive, state: "gone", timeout: beeAppearTimeout}));
			}
		} else if (beeHive.state == "regenerating") {
			const timeout = beeHive.timeout - deltaMS;
			if (timeout > 0) {
				setBeeHive(beeHive => ({...beeHive, timeout}));
			} else {
				setBeeHive(beeHive => ({...beeHive, state: "attached"}));
			}
		}
	});

	const setHiddenBeeHive = () => setBeeHive(beeHive => ({state: "gone", y: -2000, timeout: beeAppearTimeout}));

	const regenerateBeeHive = () => {
		if (!hiveBranch || isGameOver || beeHive.state !== "beeFlying") return;
		setBeeHive(beeHive => ({...beeHive, state: "regenerating", ...computeHivePosition(hiveBranch), speed: 0, timeout: Animations["BeehiveRespawn"].duration, angle: 0}));
	};

	return {beeHive, setHiddenBeeHive, dropBeeHive, regenerateBeeHive};
}
