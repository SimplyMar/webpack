import { config, mark } from "./state";

const {
	nested: { port = mark("nested") } = {}
} = config;
