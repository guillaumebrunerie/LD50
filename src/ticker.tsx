// import { Ticker } from "pixi.js";
// import { createContext, useContext, onMount, onCleanup } from "solid-js";
// import { createStore, produce } from "solid-js/store";
// import { GameState, initialState, onTick } from "./store";

// export const TickerContext = createContext();

// export const TickerProvider = ({children}) => {

// 	const callback = () => {
// 		onTick(Ticker.shared.elapsedMS, store[0], store[1]);
// 	}

// 	onMount(() => {
// 		Ticker.shared.add(callback);
// 	});
// 	onCleanup(() => {
// 		Ticker.shared.remove(callback);
// 	});

// 	return (
// 		<TickerContext.Provider value={Ticker.shared}>
// 			{children}
// 		</TickerContext.Provider>
// 	)
// }

// export const addTi
