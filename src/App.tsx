import { useState, type ReactNode, useEffect, useReducer } from "react";
import { Rectangle } from "pixi.js";
import { Container, Sprite } from "@pixi/react";
import { useButton } from "./useButton";
import { Game } from "./Game";
import { observer } from "mobx-react-lite";
import { newApp, startApp, startNewGame } from "./appLogic";
import { observable, action } from "mobx";
import { sound } from "@pixi/sound";
import {
	Bg,
	BgGround,
	Font,
	Logo,
	SoundOff,
	SoundOn,
	StartBtnDefault,
	StartBtnOn,
} from "./assets";

const StartButton = observer(({ onClick }: { onClick: () => void }) => {
	const { isActive, props } = useButton({ onClick });

	return (
		<Sprite
			texture={isActive ? StartBtnOn : StartBtnDefault}
			anchor={0.5}
			position={[360, 960]}
			hitArea={new Rectangle(-200, -100, 400, 200)}
			{...props}
		/>
	);
});
StartButton.displayName = "StartButton";

const CustomText = observer(
	({ text, x, y }: { text: string; x: number; y: number }) => {
		const scale = 0.4;
		const kerning = 10;
		const space = 30;
		const result: ReactNode[] = [];
		text.split("").forEach((char, i) => {
			if (char == ":") char = "collon";
			if (char == ".") char = "dot";
			if (char == "!") char = "ExMark";
			if (char == " ") {
				x += space * scale;
				return;
			}
			const texture = Font.textures[char];
			result.push(
				<Sprite
					anchor={[0, 1]}
					key={i}
					texture={texture}
					scale={scale}
					position={[x, y]}
				/>,
			);
			x += (texture.width + kerning) * scale;
		});
		return result;
	},
);
CustomText.displayName = "CustomText";

const useForceUpdate = () => {
	const [, forceUpdate] = useReducer((x: number) => x + 1, 0);
	return forceUpdate;
};

const useSetVolumeAll = () => {
	const forceUpdate = useForceUpdate();
	return (setter: (volume: number) => number) => {
		sound.volumeAll = setter(sound.volumeAll);
		forceUpdate();
	};
};

const SoundButton = observer(() => {
	const setVolumeAll = useSetVolumeAll();
	const toggleSound = () => {
		setVolumeAll((volume) => 1 - volume);
	};

	return (
		<Sprite
			texture={sound.volumeAll === 1 ? SoundOn : SoundOff}
			anchor={[1, 0]}
			x={700}
			y={20}
			cursor="pointer"
			eventMode="static"
			pointerdown={toggleSound}
		/>
	);
});
SoundButton.displayName = "SoundButton";

export const App = observer(() => {
	const [app] = useState(() => observable(newApp()));
	const { attempt, lt, highScore, game, previousGame } = app;
	useEffect(() => startApp(app), [app]);

	const levelSwitchDuration = 1000;
	const levelDistance = 2500;
	const ease = (t: number) => (1 - Math.cos(t * Math.PI)) / 2;
	const movingTreeX = levelDistance * (1 - ease(lt / levelSwitchDuration));
	const treeX =
		360 + (lt <= levelSwitchDuration && app.attempt > 0 ? movingTreeX : 0);
	const previousTreeX = treeX - levelDistance;

	const toTxt = (score: number) => score.toFixed(1);
	const groundY = 1350;

	return (
		<Container>
			<Sprite texture={Bg} x={0} y={0} />
			<Sprite
				texture={BgGround}
				anchor={[0.5, 1]}
				x={treeX - levelDistance / 2}
				y={groundY}
			/>
			<Sprite
				texture={BgGround}
				anchor={[0.5, 1]}
				x={previousTreeX}
				y={groundY}
			/>
			<Sprite
				texture={BgGround}
				anchor={[0.5, 1]}
				x={treeX}
				y={groundY}
			/>
			<Game
				key={attempt - 1}
				game={previousGame}
				x={previousTreeX}
				y={1280 - 115}
			/>
			<Game key={attempt} game={game} x={treeX} y={1280 - 115} />
			<CustomText text={"SCORE: " + toTxt(game.score)} x={10} y={40} />
			{game.isGameOver && (
				<Sprite texture={Logo} x={360} y={450} anchor={0.5} />
			)}
			{game.isGameOver && app.highScore > 0 && (
				<CustomText
					x={10}
					y={90}
					text={`HIGHSCORE: ${toTxt(highScore)}`}
				/>
			)}
			{game.isGameOver && (
				<StartButton
					onClick={action(() => {
						startNewGame(app);
					})}
				/>
			)}
			<SoundButton />
		</Container>
	);
});
App.displayName = "App";
