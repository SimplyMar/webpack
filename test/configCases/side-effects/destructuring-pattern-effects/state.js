export const config = {};
export const list = [];
export const state = {
	port: "not set",
	calls: []
};

/**
 * @returns {number} the default port, recorded on `state`
 */
export function useDefaultPort() {
	state.port = 8080;
	return state.port;
}

/**
 * @param {string} name name to record
 * @returns {string} the same name
 */
export function mark(name) {
	state.calls.push(name);
	return name;
}

/**
 * @returns {number} a value a pure annotation may drop
 */
export function pureDefault() {
	state.calls.push("pure");
	return 1;
}
