export const TextureData = {
	"SoundOn": "Sound_On.png",
	"SoundOff": "Sound_Off.png",
	"StartBtnDefault": "StartBtnDefault.png",
	"StartBtnOn": "StartBtnOn.png",
	"Logo": "Logo.png",
	"TreeCoronaBack": "TreeCorona_Back.png",
	"TreeCoronaFront": "TreeCorona_Front.png",
	"Bg": "Bg.png",
	"BgGround": "BgGround.png",

	"Font": "font.json",
	"Tree": "Tree.json",
	"OwlIdle": "Owl_Idle.json",
	"BeeHive": "BeeHive.png",
	"BeeHiveLoop": "BeeHive_Loop.png",
	"WoodShavingsLoop": {
		file: "WoodShavingsLoop.json",
		fps: 10,
		animations: {
			"WoodShavingsLoop": {prefix: "WoodShavingsLoop_0", start: 0, end: 4}
		}
	},
	"BeaverRun": {
		file: "BeaverRunCycle.json",
		fps: 20,
		animations: {
			"BeaverRun": {prefix: "BeaverRunCycle0", start: 0, end: 11},
		}
	},
	"BeaverAttack": {
		file: "BeaverAttack.json",
		fps: 15,
		animations: {
			"BeaverAttack": {prefix: "BeaverAttack0", start: 21, end: 26},
		}
	},
	"BeaverTransition": {
		file: "BeaverTransition.json",
		fps: 25,
		animations: {
			"BeaverTransition": {prefix: "BeaverTransition0", start: 12, end: 20},
		}
	},
	"LifeBar": "LifeBar.json",
};

export const AnimationData = {
	"BranchFall": {fps: 15},
	"Bird_Big_FlyingLoop": {fps: 25},
	"Bird_Medium_FlyingLoop": {fps: 25},
	"Bird_Small_FlyingLoop": {fps: 25},
	"Bird_Big_Land": {
		fps: 25,
		start: 12,
		end: 25,
	},
	"Bird_Medium_Land": {
		fps: 25,
		start: 12,
		end: 25,
	},
	"Bird_Small_Land": {
		fps: 25,
		start: 12,
		end: 25,
	},
	"BeeHive_Start": {fps: 20},
	"BeeHive_End": {fps: 10},
	"Owl_Idle": {fps: 25},
	"Owl_Howl": {fps: 15},
	"TheBear_Back": {fps: 15},
	"TheBear_Front": {fps: 15},
	"WoodpeckerFlyingLoop": {fps: 20},
	"WoodpeckerKnockingLoop": {fps: 20},
	"WoodpeckerKnockingToFlying": {fps: 30},
	"WoodpeckerLand": {fps: 30},
	"BeeFlyingLoop": {fps: 30},
	"BeeOnClick": {fps: 10},
	"BeehiveRespawn": {fps: 20}
}

export const SoundData = {
	"Bear": {},
	"BeaverEatsTree": {volume: 5},
	"BeaverEnters": {},
	"BeaverAteTree": {},
	"BeaverScared": {},
	"BeeHiveDrops": {},
	"BeeHiveReleased": {},
	"BranchBreaks": {},
	"BranchDrops": {},
	"BirdFly": {
		volume: 0.4,
		singleInstance: true,
	},
	"ChirpSmall": {
		file: "Bird tweets _1",
		singleInstance: true,
	},
	"ChirpMedium": {
		file: "Bird tweets _2",
		singleInstance: true,
	},
	"ChirpBig": {
		file: "Bird tweets _3",
		singleInstance: true,
	},
	"Owl": {},
	"StartButton": {},
	"TreeCrashes": {},
	"Music": {
		loop: true,
		volume: 0.4,
		highVolume: 0.4,
		lowVolume: 0.15,
	},
	"WoodpeckerKnocking": {
		volume: 0.5,
		loop: true,
	},
	"WoodpeckerFlappingWings": {
		volume: 3,
	},
}
