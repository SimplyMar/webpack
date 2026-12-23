import { list, mark } from "./state";

const [[port = mark("array-nested")] = []] = list;
