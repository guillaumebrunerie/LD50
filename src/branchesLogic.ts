import { BranchBreaks, BranchDrops } from "./assets";
import type { Point } from "./util";

export const branchLength2 = {
	A: 150,
	B: 140,
	C: 125,
};
export const branchLength3 = {
	A: 170,
	B: 150,
	C: 150,
};
export const branchDeltaX2 = 9;
export const branchDeltaY3 = {
	A: -7,
	B: 3,
	C: -6,
};

const getBranchAngles = (forceUp = false) => {
	const getAngle = () =>
		(Math.random() > 0.5 ? -1 : 1) * (20 + Math.random() * 30);
	const angle1 = forceUp ? -Math.abs(getAngle()) : getAngle();
	const deltaAngle = Math.abs(getAngle());
	const angle2 = angle1 > 0 ? angle1 - deltaAngle : angle1 + deltaAngle;
	return { angle1, angle2 };
};

const newBranch = (
	id: number,
	type: "A" | "B" | "C",
	position: Point,
	flipX: boolean,
	forceUp = false,
) => ({
	lt: 0,
	state: "attached" as "attached" | "falling" | "dropped",
	id,
	type,
	position,
	flipX,
	...getBranchAngles(forceUp),
	speed: 0,
});

export type Branch = ReturnType<typeof newBranch>;

export const isBranchOnSide = (branch: Branch, sign: number) => {
	if (branch.state !== "attached") {
		return false;
	}
	if (sign > 0) {
		return !branch.flipX;
	} else if (sign < 0) {
		return branch.flipX;
	} else {
		return true;
	}
};

export const findBranchPosition = (branch: Branch) => {
	const leftX = branch.position.x;
	const leftY = branch.position.y;

	const middleX =
		leftX +
		branchLength2[branch.type] * Math.cos((branch.angle1 * Math.PI) / 180) -
		branchDeltaY3[branch.type] * Math.sin((branch.angle1 * Math.PI) / 180);
	const middleY =
		leftY +
		branchLength2[branch.type] * Math.sin((branch.angle1 * Math.PI) / 180) +
		branchDeltaY3[branch.type] * Math.cos((branch.angle1 * Math.PI) / 180);

	const t = Math.random();
	if (t < 0.5) {
		return {
			x:
				(branch.flipX ? -1 : 1) *
				(leftX +
					t *
						2 *
						Math.cos((branch.angle1 * Math.PI) / 180) *
						branchLength2[branch.type]),
			y:
				leftY +
				t *
					2 *
					Math.sin((branch.angle1 * Math.PI) / 180) *
					branchLength2[branch.type],
		};
	} else {
		return {
			x:
				(branch.flipX ? -1 : 1) *
				(middleX +
					(t - 0.5) *
						2 *
						Math.cos((branch.angle2 * Math.PI) / 180) *
						branchLength3[branch.type]),
			y:
				middleY +
				(t - 0.5) *
					2 *
					Math.sin((branch.angle2 * Math.PI) / 180) *
					branchLength3[branch.type],
		};
	}
};

export const tickBranch = (branch: Branch, delta: number) => {
	branch.lt += (delta * 1000) / 60;
	if (branch.state != "falling") {
		return;
	}
	const dropped = branch.position.y > branchDropY;
	if (dropped) {
		void BranchDrops.play();
		// scareBeaver();
		branch.state = "dropped";
		branch.lt = 0;
	}
	branch.position.y =
		dropped ? branchDropY : branch.position.y + branch.speed;
	branch.speed += branchAcceleration * delta;
};

export const breakBranch = (branch: Branch, angle: number) => {
	const sign = branch.flipX ? -1 : 1;
	const a = ((angle * Math.PI) / 180) * sign;
	const origX = branch.position.x;
	const origY = branch.position.y;

	branch.position.x = origX * Math.cos(a) - origY * Math.sin(a);
	branch.position.y = origX * Math.sin(a) + origY * Math.cos(a);
	branch.state = "falling";
	branch.lt = 0;
	branch.angle1 += sign * angle;
	branch.angle2 += sign * angle;
	branch.speed = 40;

	// scareBirds(id);
	void BranchBreaks.play();

	// if (this.id === 2) {
	// 	dropBeeHive();
	// }
};

const branchAcceleration = 0;
const branchDropY = 60;

//

export const newBranches = () => [
	newBranch(1, "A", { x: 36, y: -300 }, false, true),
	newBranch(2, "B", { x: 36, y: -450 }, true, true),
	newBranch(3, "C", { x: 36, y: -600 }, false),
	newBranch(4, "A", { x: 36, y: -750 }, true),
	newBranch(5, "B", { x: 36, y: -900 }, false),
	newBranch(6, "C", { x: 36, y: -1050 }, true),
];

export const pickRandomBranchBySide = (branches: Branch[], side: number) => {
	const sideBranches = branches.filter((b) => isBranchOnSide(b, side));
	if (sideBranches.length === 0) {
		return null;
	}
	return sideBranches[Math.floor(Math.random() * sideBranches.length)];
};
