import { createContext, useContext } from "react";

/** true once the intro curtain has finished (or is skipped under reduced motion) */
export const IntroReadyContext = createContext(true);
export const useIntroReady = () => useContext(IntroReadyContext);
