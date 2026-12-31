import { For, Show } from "solid-pixi-js";
import { anchors3, branchDeltaX2, branchDeltaY3, branchLength2, branchLength3, useBranches, type BranchType } from "./store";
import { Spritesheets, /*Sounds*/} from "./textures";

const margin = 20;

const Branch = ({branch}: {branch: BranchType}) => {
	const {breakBranch, removeBranch} = useBranches();
	const texture2 = Spritesheets.Tree[`Branch_${branch.type}_02`];
	const texture3 = Spritesheets.Tree[`Branch_${branch.type}_03`];

	const length2 = () => branchLength2[branch.type]
	const deltaY3 = () => branchDeltaY3[branch.type]
	const middleX = () => branch.x + length2() * Math.cos(branch.angle1 * Math.PI/180) - deltaY3() * Math.sin(branch.angle1 * Math.PI/180);
	const middleY = () => branch.y + length2() * Math.sin(branch.angle1 * Math.PI/180) + deltaY3() * Math.cos(branch.angle1 * Math.PI/180);

	return (
		<container scale={[branch.flip ? -1 : 1, 1]}>
			<Show when={branch.state === "crashing"}>
				<animatedsprite
					textures={Spritesheets.BranchFall.animation}
					animationSpeed={15/60}
					loop={false}
					onComplete={() => removeBranch(branch)}
					scale={1.5}
					anchor={[0.25, 0.5]}
					x={branch.x}
					y={branch.y}
				/>
			</Show>
			<Show when={branch.state == "attached" || branch.state == "dropping"}>
				<sprite
					texture={texture2}
					anchor={[0, 0.5]}
					x={branch.x + branchDeltaX2}
					y={branch.y}
					angle={branch.angle1}
				/>
				<sprite
					texture={texture3}
					anchor={anchors3[branch.type]}
					x={middleX()}
					y={middleY()}
					angle={branch.angle2}
				/>
			</Show>
			<Show when={branch.state == "attached"}>
				<container
					x={branch.x + branchDeltaX2}
					y={branch.y}
					angle={branch.angle1}
				>
					<graphics
						ref={graphics => graphics
								.beginFill()
								.drawRect(-margin, -30, branchLength2[branch.type] + 2*margin, 60)
						}
						alpha={0.001}
						eventMode="dynamic"
						cursor="pointer"
						onpointerdown={() => breakBranch(branch)}
					/>
				</container>
				<container x={middleX()} y={middleY()} angle={branch.angle2}>
					<graphics
						ref={graphics => graphics
								.beginFill()
								.drawRect(-margin, -30, branchLength3[branch.type] + 2*margin, 60)
						}
						alpha={0.001}
						eventMode="dynamic"
						cursor="pointer"
						onpointerdown={() => breakBranch(branch)}
					/>
				</container>
			</Show>
		</container>
	);
};

export const BranchesAttached = () => {
	const {branches} = useBranches();
	return (
		<For each={branches()}>{branch => (
			<>
				<container scale={[branch.flip ? -1 : 1, 1]}>
					<sprite
						texture={Spritesheets.Tree[`Branch_${branch.type}_01`]}
						anchor={[0, 0.5]}
						x={branch.originalX}
						y={branch.originalY}
					/>
				</container>
				<Show when={branch.state == "attached"}>
					<Branch branch={branch}/>
				</Show>
			</>
		)}</For>
	)
}

export const BranchesDetached = () => {
	const {branches} = useBranches();
	return (
		<For each={branches()}>{branch => (
			<Show when={branch.state !== "attached"}>
				<Branch branch={branch}/>
			</Show>
		)}</For>
	)
}
