import { createContext, useContext } from "solid-js";
import { createStore } from "solid-js/store";
import { GameState, initialState } from "./store";

export const GameStateContext = createContext<ReturnType<typeof createStore<GameState>>>();

export const GameStateProvider = (props) => {
	const store = createStore(initialState);

	return (
		<GameStateContext.Provider value={store}>
			{props.children}
		</GameStateContext.Provider>
	)
}

export const useStore = () => {
	const store = useContext(GameStateContext);
	if (!store) {
		throw new Error("Trying to call useStore outside the provider.");
	}
	return store;
}
