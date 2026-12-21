import { readFile, writeFile } from "node:fs/promises";

const documentationUrl = new URL("../src/pages/documentation.md", import.meta.url);
const readmeUrl = new URL("../README.md", import.meta.url);
const documentation = await readFile(documentationUrl, "utf8");
const frontmatter = documentation.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);

if (!frontmatter) {
  throw new Error("Documentation Markdown page is missing its frontmatter.");
}

const readme = `${documentation.slice(frontmatter[0].length).trim()}\n`;
const currentReadme = await readFile(readmeUrl, "utf8");

if (currentReadme !== readme) {
  await writeFile(readmeUrl, readme);
}
