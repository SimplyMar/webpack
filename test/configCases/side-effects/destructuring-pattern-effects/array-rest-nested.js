import { list, mark } from "./state";

const [...[item = mark("array-rest-nested")]] = list;
