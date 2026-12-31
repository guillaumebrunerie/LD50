import { action } from "mobx";
import { newGame, startGame, tickGame } from "./gameLogic";
import { fadeVolume, musicVolume } from "./sounds";
import { Ticker } from "pixi.js";
import { sound } from "@pixi/sound";
import { Music, StartButton, TreeCrashes } from "./assets";

export const newApp = () => ({
	lt: 0,
	attempt: 0,
	highScore: 0,
	game: newGame(true),
	previousGame: newGame(true),
});

type App = ReturnType<typeof newApp>;

export const startApp = (app: App) => {
	console.log("MUSIC start");
	sound.init();
	void Music.play();
	const tick = action((delta: number) => {
		tickApp(app, delta);
	});
	Ticker.shared.add(tick);
	return () => {
		Ticker.shared.remove(tick);
		sound.close();
		console.log("MUSIC stoxpe ");
	};
};

export const startNewGame = (app: App) => {
	fadeVolume(Music, musicVolume.high, musicVolume.low, 500);
	void StartButton.play();
	app.attempt++;
	app.previousGame = app.game;
	app.game = newGame();
	startGame(app.game);
	app.lt = 0;
};

const tickApp = (app: App, delta: number) => {
	app.lt += (delta * 1000) / 60;
	tickGame(app.game, () => gameOver(app), delta);
};

const gameOver = (app: App) => {
	if (!app.game.isGameOver) {
		app.game.isGameOver = true;
		fadeVolume(Music, musicVolume.low, musicVolume.high, 500);
		void TreeCrashes.play();
		app.highScore = Math.max(app.highScore, app.game.score);
	}
};
