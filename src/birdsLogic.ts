import { ChirpBig, ChirpMedium, ChirpSmall } from "./assets";
import type { Game } from "./gameLogic";
import { move } from "./move";
import { distance, randomDestination, type Point } from "./util";

const birdSpeed = 10;

const birdDistance = 50;
export type Size = "Small" | "Medium" | "Big";

export const newBird = (
	size: Size,
	from: Point,
	dest: Point,
	destBranch: number,
	leaving = false,
) => ({
	lt: 0,
	state:
		leaving ? "leaving" : (
			("flying" as "flying" | "standing" | "leaving" | "gone")
		),
	position: from,
	dest,
	destBranch,
	branch: -1,
	size,
});

export type Bird = ReturnType<typeof newBird>;

export const removeBird = (bird: Bird, angle: number, dirFactor = 1) => {
	const Chirp = {
		Small: ChirpSmall,
		Medium: ChirpMedium,
		Big: ChirpBig,
	}[bird.size];
	void Chirp.play();
	bird.state = "leaving";
	bird.dest = randomDestination(
		angle,
		(bird.position.x / Math.abs(bird.position.x)) * dirFactor,
	);
	bird.destBranch = -1;
};

export const isBirdTooClose = (bird: Bird, position: Point) => {
	switch (bird.state) {
		case "standing":
			return distance(bird.position, position) < birdDistance;
		case "flying":
			return distance(bird.dest, position) < birdDistance;
		case "leaving":
			return false;
	}
};

export const tickBird = (bird: Bird, game: Game, delta: number) => {
	bird.lt += (delta * 1000) / 60;

	const { arrived, position } = move(
		bird.position,
		bird.dest,
		delta,
		birdSpeed,
	);
	if (arrived) {
		if (bird.destBranch == -1) {
			removeBird(bird, game.tree.angle);
		}
		if (
			bird.destBranch &&
			!game.tree.branches.some(
				(b) => b.id === bird.destBranch && b.state == "attached",
			)
		) {
			removeBird(bird, game.tree.angle);
		} else {
			bird.position = position;
			bird.branch = bird.destBranch;
			bird.state = "standing";
		}
	} else {
		bird.position = position;
	}
};
