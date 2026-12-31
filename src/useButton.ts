import type { EventMode } from "pixi.js";
import { useCallback, useState } from "react";

export const useButton = ({ onClick }: { onClick: () => void }) => {
	const [isPressed, setIsPressed] = useState(false);
	const [isHovered, setIsHovered] = useState(false);

	const mouseover = useCallback(() => setIsHovered(true), []);
	const mouseout = useCallback(() => setIsHovered(false), []);
	const pointerdown = useCallback(() => setIsPressed(true), []);
	const pointerup = useCallback(() => {
		onClick();
		setIsPressed(false);
	}, [onClick]);
	const pointerupoutside = useCallback(() => setIsPressed(false), []);

	return {
		isHovered,
		isPressed,
		isPending: isHovered || isPressed,
		isActive: isHovered && isPressed,
		props: {
			eventMode: "static" as EventMode,
			cursor: "pointer",
			mouseover,
			mouseout,
			pointerdown,
			pointerup,
			pointerupoutside,
		},
	};
};
