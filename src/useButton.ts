import { createSignal } from "solid-js";

export default function useButton({onClick}: {onClick: () => void}) {
	const [isPressed, setIsPressed] = createSignal(false);
	const [isHovered, setIsHovered] = createSignal(false);

	return {
		isHovered,
		isPressed,
		isPending: () => isHovered() || isPressed(),
		isActive: () => isHovered() && isPressed(),
		props: {
			eventMode: "dynamic" as const,
			cursor: "pointer",
			onmouseover: (): void => void setIsHovered(true),
			onmouseout: (): void => void setIsHovered(false),
			onpointerdown: (): void => void setIsPressed(true),
			onpointerup: (): void => {
				onClick();
				setIsPressed(false);
			},
			onpointerupoutside: (): void => void setIsPressed(true),
		}
	};
}
