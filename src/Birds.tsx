import { For, Show } from "solid-js";
import { BirdType, useBirds } from "./store";
import { Spritesheets } from "./textures";
// import AnimatedSprite from "./components/AnimatedSprite";
// import Circle from "./components/Circle";
// import useTicker from "./hooks/useTicker";
// import useSetInterval from "./hooks/useSetInterval";

// import move from "./move";
// import { findPosition } from "./Branches";


const birdProbabilities = [
	{"in": 1, "out": 0}, // Probabilities of birds arriving/leaving when there is 0
	{"in": 1, "out": 0}, // 1
	{"in": 1, "out": 0}, // 2
	{"in": 1, "out": 0.2}, // 3
	{"in": 0.7, "out": 0.3}, // 4
	{"in": 0.5, "out": 0.5}, // 5
	{"in": 0.3, "out": 0.7}, // 6
	{"in": 0.2, "out": 1}, // 7
]

// export const useBirds = ({branches, isGameOver, angle, currentWeight}) => {
// 	const [birds, setBirds] = React.useState([]);

// 	// Main loop for flying birds
// 	useTicker(delta => setBirds(birds => birds.flatMap(bird => {
// 		if (bird.state === "flying") {
// 			const result = flyBird(bird, delta);
// 			return [result];
// 		} else if (bird.state === "leaving") {
// 			const result = flyBird(bird, delta);
// 			if (result.state == "standing") {
// 				return []
// 			}
// 			return [result];
// 		} else {
// 			return [bird];
// 		}
// 	})));

// 	useSetInterval(() => {
// 		if (isGameOver) {
// 			return;
// 		}
// 		const data = birdProbabilities[birds.length]
// 		const newBird = Math.random() < (data ? data["in"] : 0.1);
// 		const birdLeaves = Math.random() < (data ? data["out"] : 1);
// 		if (birdLeaves) {
// 			removeRandomBird();
// 		}
// 		if (newBird) {
// 			addBird();
// 		}
// 	}, 1000);
// }

const anchorY = 0.75;
const hitboxSize = {
	"Small": 50,
	"Medium": 60,
	"Big": 65,
};
const hitboxOffsetY = {
	"Small": 40,
	"Medium": 55,
	"Big": 45,
};

const Bird = ({bird}: {bird: BirdType}) => {
	const onClick = () => {};

	return (
		<container>
			<Show when={bird.state == "flying" || bird.state == "leaving"}>
				<animatedsprite
					textures={Spritesheets[`Bird_${bird.size}_FlyingLoop`].animation}
					loop
					animationSpeed={25/60}
					anchor={[0.5, anchorY]}
					x={bird.x}
					y={bird.y}
				/>
			</Show>
			<Show when={bird.state == "sitting"}>
				<animatedsprite
					textures={Spritesheets[`Bird_${bird.size}_Land`].animation.slice(12)}
					loop={false}
					animationSpeed={25/60}
					anchor={[0.5, anchorY]}
					x={bird.x}
					y={bird.y}
				/>
				<graphics
					ref={graphics => graphics
							.beginFill()
							.drawCircle(0, 0, hitboxSize[bird.size])
						}
					x={bird.x}
					y={bird.y - hitboxOffsetY[bird.size]}
					alpha={0.001}
					eventMode="dynamic"
					cursor="pointer"
					onpointerdown={onClick}
				/>
			</Show>
		</container>
	)
};

export const Birds = () => {
	const {birds} = useBirds();
	return (
		<For each={birds()}>
			{bird => <Bird bird={bird}/>}
		</For>
	);
};
