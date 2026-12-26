import { processJson } from "./logic.js";

self.onmessage = (event) => {
  const { id, input, options } = event.data;
  const result = processJson(input, options);
  self.postMessage({ id, result });
};
