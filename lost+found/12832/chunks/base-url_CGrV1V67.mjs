globalThis.process ??= {}; globalThis.process.env ??= {};
const baseUrl = "/".replace(/\/$/, "");

export { baseUrl as b };
