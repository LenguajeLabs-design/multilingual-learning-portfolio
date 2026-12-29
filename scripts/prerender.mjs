// Writes the finished home page into dist/index.html, so it can be read before (or without) JavaScript.
// Runs at the end of `npm run build`, after the browser build and the server build of src/main.tsx.
import { readFile, rm, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "../.prerender/main.js";

const page = new URL("../dist/index.html", import.meta.url);
const template = await readFile(page, "utf8");
if (!template.includes("<!--app-->")) throw new Error("dist/index.html has no <!--app--> marker");
const html = renderToString(createElement(App));
if (!html.includes("<h1")) throw new Error("The prerendered page has no heading");
await writeFile(page, template.replace("<!--app-->", () => html));
await rm(new URL("../.prerender", import.meta.url), { recursive: true });
