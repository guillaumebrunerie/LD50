import { Birds } from "./Birds";
import { BranchesAttached, BranchesDetached } from "./Branches";
import { GameStateProvider } from "./gameState";
import { useBirds, useTree } from "./store";
// import useOnMount from "./hooks/useOnMount";

// import {BranchesDetached, BranchesAttached, useBranches} from "./Branches";
// import {Birds, useBirds} from "./Birds";
// import {Beaver, WoodShavings, useBeaver} from "./Beaver";
// import {BeeHiveAttached, BeeHiveDetached, BearBack, BearFront, Bee, useBeeHiveAndBear} from "./BeeHiveAndBear";
// import {OwlBack, OwlFront, useOwl} from "./Owl";
import {Stump, TrunkBack, Trunk, TreeFront// , useTree
} from "./Tree";
// import {Woodpecker, useWoodpecker} from "./Woodpecker";

const Game = (props) => {
	return (
		<GameStateProvider>
			<GameContents {...props}/>
		</GameStateProvider>
	)
}

const GameContents = ({x, y, isFirstScreen, isGameOver, gameOver}) => {
	// const currentWeight = () => {
	// 	let weight = 0;
	// 	// Birds weight
	// 	birds.filter(b => b.state === "standing").forEach(b => {
	// 		if (b.x > 0) {
	// 			weight += birdWeight[b.size];
	// 		} else {
	// 			weight -= birdWeight[b.size];
	// 		}
	// 	});
	// 	// Branch weight
	// 	const leftBranches = branches.filter(b => b.state === 0 && b.flipX).length;
	// 	const rightBranches = branches.filter(b => b.state === 0 && !b.flipX).length;
	// 	weight += branchWeight * (rightBranches - leftBranches);
	// 	if (leftBranches == 0) weight += 7;
	// 	if (rightBranches == 0) weight -= 7;
	// 	if (leftBranches == 0 && rightBranches == 0) weight += angle / Math.abs(angle) * 15;
	// 	// Hive weight
	// 	if (beeHive.state === "attached") {
	// 		weight -= beeHiveWeight;
	// 	}
	// 	return weight;
	// }

	// const {
	// 	tree,
	// 	chopTree,
	// 	angle,
	// 	setAngle,
	// 	setSpeed,
	// 	limitAngle,
	// } = useTree({
	// 	isGameOver,
	// 	gameOver,
	// 	scareAllBirds: (...args) => scareAllBirds(...args),
	// 	currentWeight,
	// });

	// const {
	// 	beaver,
	// 	scareBeaver,
	// 	treeHealth,
	// } = useBeaver({isGameOver, tree, chopTree});

	// const {
	// 	branches,
	// 	breakBranch,
	// } = useBranches({angle, scareBirds: (...args) => scareBirds(...args), scareBeaver, dropBeeHive: (...args) => dropBeeHive(...args)});

	// const {
	// 	birds,
	// 	flipBird,
	// 	addInitialBirds,
	// 	scareAllBirds,
	// 	scareBirds,
	// } = useBirds({branches, isGameOver, angle, currentWeight});

	// const {
	// 	woodpecker,
	// 	callWoodpecker,
	// 	scareWoodpecker,
	// } = useWoodpecker({setSpeed, angle, setAngle});

	// const {
	// 	owl,
	// 	owlTrigger,
	// } = useOwl({callWoodpecker});

	// const {
	// 	beeHive,
	// 	setHiddenBeeHive,
	// 	dropBeeHive,
	// 	regenerateBeeHive,
	// } = useBeeHiveAndBear({branches, scareAllBirds, scareBeaver, setSpeed, angle, setAngle, isGameOver});

	// useOnMount(() => {
	// 	if (isFirstScreen) {
	// 		setAngle(-90);
	// 		setHiddenBeeHive();
	// 	} else {
	// 		addInitialBirds();
	// 	}
	// });

	const {angle, start} = useTree();
	const {addInitialBirds} = useBirds();
	start();
	addInitialBirds();

	return (
		<container x={x} y={y} scale={0.9}>
			<Stump/>
			<container angle={angle()}>
				<TrunkBack/>
				{/*<OwlBack owl={owl} onClick={owlTrigger}/>*/}
				{/* <BearBack beeHive={beeHive}/>*/}
				<Trunk/>
				{/*<OwlFront owl={owl}/>*/}
				{/*<BearFront beeHive={beeHive}/>*/}
				<BranchesAttached/>
				{/*<BeeHiveAttached beeHive={beeHive} angle={-angle} onClick={(Math.abs(angle) <= limitAngle) && dropBeeHive}/>*/}
				<Birds/>
				<TreeFront/>
			</container>
			{/*<Woodpecker woodpecker={woodpecker} onClick={scareWoodpecker}/>*/}
			{/* <BeeHiveDetached beeHive={beeHive}/>*/}
			<BranchesDetached/>
			{/* <WoodShavings beaver={beaver}/>*/}
			{/*<Beaver beaver={beaver}/>*/}
			{/* <Bee beeHive={beeHive} regenerateBeeHive={regenerateBeeHive} isGameOver={isGameOver}/>*/}
		</container>
	);
};

export default Game;
