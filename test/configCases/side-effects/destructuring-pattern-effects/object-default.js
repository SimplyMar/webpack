import { config, useDefaultPort } from "./state";

const { port = useDefaultPort() } = config;
