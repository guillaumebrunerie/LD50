import { DisplayObject, Rectangle } from "pixi.js";
import { createSignal } from "solid-js";
import useButton from "./useButton";
import { Spritesheets, Textures } from "./textures";
import Game from "./Game";
// import {sound} from "@pixi/sound";
// import {Textures, Sounds} from "./Loader";
// import {Container, Sprite} from "react-pixi-fiber/index.js";
// import useButton from "@hooks/useButton";
// import useLocalTime from "@hooks/useLocalTime";
// import useTicker from "@hooks/useTicker";
// import useOnMount from "@hooks/useOnMount";

// import Game from "./Game";


const StartButton = ({onClick}: {onClick: () => void}) => {
	const {isActive, props} = useButton({onClick});

	return (
		<sprite
			texture={isActive() ? Textures.StartBtnOn : Textures.StartBtnDefault}
			anchor={0.5}
			x={360}
			y={960}
			hitArea={new Rectangle(-200, -100, 400, 200)}
			{...props}
		/>
	);
};

const CustomText = (props: {text: string, x: number, y: number}) => {
	const scale = 0.4;
	const kerning = 10;
	const space = 30;
	// let x = props.x;
	const renderText = (text: string, x: number, y: number) => {
		let result: DisplayObject[] = [];
		text.split("").forEach(char => {
			if (char == ":") char = "collon";
			if (char == ".") char = "dot";
			if (char == "!") char = "ExMark";
			if (char == " ") {
				x += space * scale;
				return;
			}
			const texture = Spritesheets.Font[char];
			result.push(
				<sprite
					anchor={[0, 1]}
					texture={texture}
					scale={scale}
					x={x}
					y={y}
				/>
			);
			x += (texture.width + kerning) * scale;
		});
		return result;
	};

	return (
		<>
			{renderText(props.text, props.x, props.y)}
		</>
	);
};

// const SoundButton = () => {
// 	// const toggleSound = () => {
// 	// 	sound.volumeAll = 1 - sound.volumeAll;
// 	// }

// 	return (
// 		<sprite
// 			texture={sound.volumeAll === 1 ? Textures.SoundOn : Textures.SoundOff}
// 			anchor={[1,0]}
// 			x={700}
// 			y={20}
// 			buttonMode
// 			interactive
// 			pointerdown={toggleSound}
// 		/>
// 	)
// }

// const fadeVolume = (sound, from, to, duration) => {
// 	const steps = 10;
// 	let step = 0;
// 	const interval = setInterval(() => {
// 		if (step > steps) {
// 			clearInterval(interval);
// 		}
// 		sound.volume = from + (to - from) * step/steps;
// 		step++
// 	}, duration / steps);
// }

const App = () => {
	const [isGameOver, setIsGameOver] = createSignal(false);
	const [attempt, setAttempt] = createSignal(0);
	const [highScore, setHighScore] = createSignal(0);

	// useOnMount(() => {
	// 	Sounds.Music.play();
	// })

	const [score, setScore] = createSignal(0);
	// useTicker(delta => {
	// 	if (!isGameOver) {
	// 		setScore(score => score + (delta * 16.67) / 1000);
	// 	}
	// })

	const gameOver = () => {
		if (!isGameOver()) {
			// fadeVolume(Sounds.Music, Sounds.Music.lowVolume, Sounds.Music.highVolume, 500);
			setIsGameOver(true);
			// Sounds.TreeCrashes.play();
			setHighScore(highScore => Math.max(highScore, score()));
		}
	};

	const newGame = () => {
		console.log("New game!");
		// fadeVolume(Sounds.Music, Sounds.Music.highVolume, Sounds.Music.lowVolume, 500);
		// Sounds.StartButton.play();
		// setAttempt(attempt => attempt + 1);
		// setTimeout(() => {
		// 	setIsGameOver(false);
		// 	setScore(0);
		// });
		// reset();
	}

	// const {t, reset} = useLocalTime();
	const t = 0;
	const levelSwitchDuration = 1000;
	const levelDistance = 2500;
	const ease = (t: number) => (1 - Math.cos(t * Math.PI)) / 2;
	const movingTreeX = levelDistance * (1 - ease(t / levelSwitchDuration));
	const treeX = 360 + ((t <= levelSwitchDuration && attempt() > 0) ? movingTreeX : 0);
	const previousTreeX = treeX - levelDistance;

	const toTxt = (score: number) => score.toFixed(1);
	const groundY = 1350;

	return (
		<container>
			<sprite texture={Textures.Bg} x={0} y={0}/>
			<sprite texture={Textures.BgGround} anchor={[0.5, 1]} x={treeX - levelDistance / 2} y={groundY}/>
			<sprite texture={Textures.BgGround} anchor={[0.5, 1]} x={previousTreeX} y={groundY}/>
			<sprite texture={Textures.BgGround} anchor={[0.5, 1]} x={treeX} y={groundY}/>
			{/*<Game key={attempt - 1} isGameOver={true} gameOver={() => {}} x={previousTreeX} y={1280 - 115}/>
			<Game key={attempt} isFirstScreen={attempt == 0} isGameOver={isGameOver} gameOver={gameOver} x={treeX} y={1280 - 115}/>*/}

			<Game isFirstScreen={attempt() == 0} isGameOver={isGameOver()} gameOver={gameOver} x={treeX} y={1280 - 115}/>

			<CustomText text={"SCORE: " + toTxt(score())} x={10} y={40}/>
			{isGameOver() && <sprite texture={Textures.Logo} x={360} y={450} anchor={0.5}/>}
			{isGameOver() && score() > 0 && <CustomText x={10} y={90} text={`HIGHSCORE: ${toTxt(highScore())}`}/>}
			{isGameOver() && <StartButton onClick={newGame}/>}
			{/*<SoundButton/>*/}
		</container>
	);
};

export default App;
