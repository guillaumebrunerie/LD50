// import useOnMount from "./hooks/useOnMount";

import { Container } from "@pixi/react";
// import { Woodpecker } from "./Woodpecker";
import { Stump, TreeFront, Trunk, TrunkBack } from "./Tree";
import { observer } from "mobx-react-lite";
import { Birds } from "./Birds";
import type { Game as GameT } from "./gameLogic";
import { BranchesAttached, BranchesDetached } from "./Branches";
import { Beaver, WoodShavings } from "./Beaver";
// import { Woodpecker } from "./Woodpecker";

// import { BranchesDetached, BranchesAttached, useBranches } from "./Branches";
// import { Birds, useBirds } from "./Birds";
// import { Beaver, WoodShavings, useBeaver } from "./Beaver";
// import {
// 	BeeHiveAttached,
// 	BeeHiveDetached,
// 	BearBack,
// 	BearFront,
// 	Bee,
// 	useBeeHiveAndBear,
// } from "./BeeHiveAndBear";
// import { OwlBack, OwlFront, useOwl } from "./Owl";
// import { Stump, TrunkBack, Trunk, TreeFront, useTree } from "./Tree";
// import { Woodpecker, useWoodpecker } from "./Woodpecker";

// const beeHiveWeight = 1;

// const useGame = (props: {
// 	isFirstScreen?: boolean;
// 	onGameOver: () => void;
// }) => {
// 	const game = useLocalObservable(() => newGame(props));
// 	useEffect(() => {
// 		startGame(game);
// 	}, [game]);
// 	useTick(
// 		action((delta) => {
// 			tickGame(game, delta, props.onGameOver);
// 		}),
// 	);
// 	return game;
// };

// const GameContext = createContext<GameProps | null>(null);

// const GameProvider = ({
// 	game,
// 	children,
// }: {
// 	game: GameProps;
// 	children: React.ReactNode;
// }) => {
// 	return <GameContext.Provider value={game}>{children}</GameContext.Provider>;
// };

// export const useGameContext = () => {
// 	const game = useContext(GameContext);
// 	if (!game) {
// 		throw new Error("useGameContext must be used within a GameProvider");
// 	}
// 	return game;
// };

// export const useDispatch = () => {
// 	const game = useContext(GameContext);
// 	if (!game) {
// 		throw new Error("useDispatch must be used within a GameProvider");
// 	}
// 	const dispatch = action(
// 		<T extends unknown[]>(
// 			fn: (game: GameProps, ...args: T) => void,
// 			...args: T
// 		) =>
// 			() =>
// 				fn(game, ...args),
// 	);
// 	return dispatch;
// };

type GameCProps = {
	x: number;
	y: number;
	game: GameT;
};

export const Game = observer(({ x, y, game }: GameCProps) => {
	const { tree, /*woodpecker,*/ birds, beaver } = game;
	const { angle } = tree;

	return (
		<Container x={x} y={y} scale={0.9}>
			<Stump tree={tree} />
			<Container angle={angle}>
				<TrunkBack />
				<Trunk tree={tree} />
				<BranchesAttached game={game} tree={tree} />
				<Birds game={game} birds={birds} treeAngle={angle} />
				<TreeFront />
			</Container>
			{/* <Woodpecker woodpecker={woodpecker} /> */}
			<BranchesDetached tree={tree} />
			<WoodShavings beaver={beaver} />
			<Beaver beaver={beaver} />
		</Container>
	);

	// const { tree, chopTree, angle, setAngle, setSpeed, limitAngle } = useTree({
	// 	isGameOver,
	// 	gameOver,
	// 	scareAllBirds: (...args) => scareAllBirds(...args),
	// 	currentWeight,
	// });

	// const { beaver, scareBeaver, treeHealth } = useBeaver({
	// 	isGameOver,
	// 	tree,
	// 	chopTree,
	// });

	// const { branches, breakBranch } = useBranches({
	// 	angle,
	// 	scareBirds: (...args) => scareBirds(...args),
	// 	scareBeaver,
	// 	dropBeeHive: (...args) => dropBeeHive(...args),
	// });

	// const { birds, flipBird, addInitialBirds, scareAllBirds, scareBirds } =
	// 	useBirds({ branches, isGameOver, angle, currentWeight });

	// const { woodpecker, callWoodpecker, scareWoodpecker } = useWoodpecker({
	// 	setSpeed,
	// 	angle,
	// 	setAngle,
	// });

	// const { owl, owlTrigger } = useOwl({ callWoodpecker });

	// const { beeHive, setHiddenBeeHive, dropBeeHive, regenerateBeeHive } =
	// 	useBeeHiveAndBear({
	// 		branches,
	// 		scareAllBirds,
	// 		scareBeaver,
	// 		setSpeed,
	// 		angle,
	// 		setAngle,
	// 		isGameOver,
	// 	});

	// useOnMount(() => {
	// 	if (isFirstScreen) {
	// 		setAngle(-90);
	// 		setHiddenBeeHive();
	// 	} else {
	// 		addInitialBirds();
	// 	}
	// });

	// return (
	// 	<Container x={x} y={y} scale={0.9}>
	// 		<Stump tree={tree} />
	// 		<Container angle={tree.getState().angle}>
	// 			<TrunkBack />
	// 			{/* 	<OwlBack owl={owl} onClick={owlTrigger} /> */}
	// 			{/* 	<BearBack beeHive={beeHive} /> */}
	// 			<Trunk tree={tree} health={treeHealth} />
	// 			{/* 	<OwlFront owl={owl} /> */}
	// 			{/* 	<BearFront beeHive={beeHive} /> */}
	// 			<BranchesAttached
	// 				branches={branches}
	// 				breakBranch={breakBranch}
	// 			/>
	// 			{/* 	<BeeHiveAttached */}
	// 			{/* 		beeHive={beeHive} */}
	// 			{/* 		angle={-angle} */}
	// 			{/* 		onClick={Math.abs(angle) <= limitAngle && dropBeeHive} */}
	// 			{/* 	/> */}
	// 			{/* 	<Birds birds={birds} flipBird={flipBird} angle={angle} /> */}
	// 			{/* 	<TreeFront /> */}
	// 		</Container>
	// 		<Woodpecker woodpecker={woodpecker} />
	// 		{/* <Woodpecker woodpecker={woodpecker} onClick={scareWoodpecker} /> */}
	// 		{/* <BeeHiveDetached beeHive={beeHive} /> */}
	// 		{/* <BranchesDetached branches={branches} /> */}
	// 		{/* <WoodShavings beaver={beaver} /> */}
	// 		{/* <Beaver beaver={beaver} /> */}
	// 		{/* <Bee */}
	// 		{/* 	beeHive={beeHive} */}
	// 		{/* 	regenerateBeeHive={regenerateBeeHive} */}
	// 		{/* 	isGameOver={isGameOver} */}
	// 		{/* /> */}
	// 	</Container>
});
Game.displayName = "Game";
