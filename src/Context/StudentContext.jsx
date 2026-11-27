import { createContext } from "react";

let StudetnContext = createContext();

StudetnContext.value = { name: "hello" };

export { StudetnContext };
