import { Container, Sprite } from "@pixi/react";
import {
	type Branch as BranchT,
	branchDeltaX2,
	branchDeltaY3,
	branchLength2,
	branchLength3,
	breakBranch,
} from "./branchesLogic";
import { Rectangle } from "./Rectangle";
import { observer } from "mobx-react-lite";
import { action } from "mobx";
import type { Tree as TreeT } from "./treeLogic";
import { getFrame } from "./Animation";
import { type Game as GameT, scareBirdsOnBranch } from "./gameLogic";
import { BranchFall, Tree } from "./assets";

const anchors3 = {
	A: [0.07, 0.8] as [number, number],
	B: [0.06, 0.5] as [number, number],
	C: [0.08, 0.5] as [number, number],
};

const margin = 20;

const BranchAttached = observer(
	({
		branch,
		onBranchBreak,
	}: {
		branch: BranchT;
		onBranchBreak: () => void;
	}) => {
		if (branch.state != "attached") {
			return null;
		}
		return <Branch branch={branch} onBranchBreak={onBranchBreak} />;
	},
);
BranchAttached.displayName = "BranchAttached";

const BranchDetached = observer(({ branch }: { branch: BranchT }) => {
	if (branch.state == "attached") {
		return null;
	}
	return <Branch branch={branch} onBranchBreak={() => {}} />;
});
BranchDetached.displayName = "BranchDetached";

const Branch = observer(
	({
		branch,
		onBranchBreak,
	}: {
		branch: BranchT;
		onBranchBreak: () => void;
	}) => {
		const { state, lt, type, angle1, angle2, flipX, position } = branch;

		if (state == "dropped") {
			return (
				<Container scale={[flipX ? -1 : 1, 1]}>
					<Sprite
						texture={getFrame(BranchFall, 15, lt, "remove")}
						scale={1.5}
						anchor={[0.25, 0.5]}
						position={position}
					/>
				</Container>
			);
		}

		const texture1 = Tree.textures[`Branch_${type}_01`];
		const texture2 = Tree.textures[`Branch_${type}_02`];
		const texture3 = Tree.textures[`Branch_${type}_03`];

		const leftX = position.x;
		const leftY = position.y;

		const middleX =
			leftX +
			branchLength2[type] * Math.cos((angle1 * Math.PI) / 180) -
			branchDeltaY3[type] * Math.sin((angle1 * Math.PI) / 180);
		const middleY =
			leftY +
			branchLength2[type] * Math.sin((angle1 * Math.PI) / 180) +
			branchDeltaY3[type] * Math.cos((angle1 * Math.PI) / 180);

		return (
			<Container scale={[flipX ? -1 : 1, 1]}>
				<Sprite
					texture={texture1}
					anchor={[0, 0.5]}
					position={position}
				/>
				<Sprite
					texture={texture2}
					anchor={[0, 0.5]}
					position={{
						x: position.x + branchDeltaX2,
						y: position.y,
					}}
					angle={angle1}
				/>
				<Sprite
					texture={texture3}
					anchor={anchors3[type]}
					position={{ x: middleX, y: middleY }}
					angle={angle2}
				/>
				{state == "attached" && (
					<Container
						position={{
							x: position.x + branchDeltaX2,
							y: position.y,
						}}
						angle={angle1}
					>
						<Rectangle
							x={-margin}
							y={-30}
							width={branchLength2[type] + 2 * margin}
							height={60}
							alpha={0.001}
							eventMode="dynamic"
							cursor="pointer"
							pointerdown={action(onBranchBreak)}
						/>
					</Container>
				)}
				{state == "attached" && (
					<Container
						position={{ x: middleX, y: middleY }}
						angle={angle2}
					>
						<Rectangle
							x={-margin}
							y={-30}
							width={branchLength3[type] + 2 * margin}
							height={60}
							alpha={0.001}
							eventMode="dynamic"
							cursor="pointer"
							pointerdown={action(onBranchBreak)}
						/>
					</Container>
				)}
			</Container>
		);
	},
);
Branch.displayName = "Branch";

export const BranchesAttached = observer(
	({ game, tree }: { game: GameT; tree: TreeT }) => {
		return tree.branches.map((branch, i) => {
			return (
				<BranchAttached
					key={i}
					branch={branch}
					onBranchBreak={() => {
						breakBranch(branch, tree.angle);
						scareBirdsOnBranch(game, branch.id);
					}}
				/>
			);
		});
	},
);
BranchesAttached.displayName = "BranchesAttached";

export const BranchesDetached = observer(({ tree }: { tree: TreeT }) => {
	return tree.branches.map((branch, i) => {
		return <BranchDetached key={i} branch={branch} />;
	});
});
BranchesDetached.displayName = "BranchesDetached";

// export const useBranches = ({
// 	angle,
// 	scareBirds,
// 	scareBeaver,
// 	dropBeeHive,
// }) => {
// 	const [branches, setBranches] = React.useState([
// 		{
// 			id: 1,
// 			x: 36,
// 			y: -300,
// 			flipX: false,
// 			state: 0,
// 			...getBranchAngles(true),
// 			type: "A",
// 		},
// 		{
// 			id: 2,
// 			x: 36,
// 			y: -450,
// 			flipX: true,
// 			state: 0,
// 			...getBranchAngles(true),
// 			type: "B",
// 		},
// 		{
// 			id: 3,
// 			x: 36,
// 			y: -600,
// 			flipX: false,
// 			state: 0,
// 			...getBranchAngles(),
// 			type: "C",
// 		},
// 		{
// 			id: 4,
// 			x: 36,
// 			y: -750,
// 			flipX: true,
// 			state: 0,
// 			...getBranchAngles(),
// 			type: "A",
// 		},
// 		{
// 			id: 5,
// 			x: 36,
// 			y: -900,
// 			flipX: false,
// 			state: 0,
// 			...getBranchAngles(),
// 			type: "B",
// 		},
// 		{
// 			id: 6,
// 			x: 36,
// 			y: -1050,
// 			flipX: true,
// 			state: 0,
// 			...getBranchAngles(),
// 			type: "C",
// 		},
// 	]);

// 	const branchAcceleration = 0;
// 	const branchDropY = 60
// 	useTicker((delta) => {
// 		setBranches(
// 			branches.map((branch) => {
// 				if (!branch.dropping || branch.dropped) {
// 					return branch;
// 				}
// 				const dropped = branch.y > branchDropY;
// 				if (dropped) {
// 					Sounds.BranchDrops.play();
// 					scareBeaver();
// 				}
// 				const y = dropped ? branchDropY : branch.y + branch.speed;
// 				return {
// 					...branch,
// 					dropped,
// 					y,
// 					speed: branch.speed + branchAcceleration * delta,
// 				};
// 			}),
// 		);
// 	});
