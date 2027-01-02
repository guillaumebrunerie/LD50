import { Texture } from "pixi.js";
import { createSignal } from "solid-js";
import { useApp } from "solid-pixi-js";

const Button = (props: {playVideo: () => void}) => {
	const app = useApp();
	return (
		<graphics
			ref={graphics => graphics.beginFill(0x444444, 0.5)
					.drawRoundedRect(0, 0, 100, 100, 10)
					.endFill()
					.beginFill(0xffffff)
					.moveTo(36, 30)
					.lineTo(36, 70)
					.lineTo(70, 50)
			}
			x={app.screen.width/2}
			y={app.screen.height/2}
			interactive
			cursor="pointer"
			onpointertap={() => props.playVideo()}
		/>
	)
}

export const Example = () => {
	const app = useApp();
	const [videoPlaying, setVideoPlaying] = createSignal(false);
	const playVideo = () => setVideoPlaying(true);
	return (
		<container>
			<Show when={videoPlaying()} fallback={<Button playVideo={playVideo}/>}>
				<sprite
					texture={Texture.from("examples/assets/video.mp4")}
					width={app.screen.width}
					height={app.screen.height}
				/>
			</Show>
		</container>
	)
}
