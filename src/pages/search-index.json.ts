import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import aboutPage from "./about.md?raw";
import contactPage from "./contact.md?raw";
import documentationPage from "./documentation.md?raw";
import donatePage from "./donate.md?raw";

const pageDocuments = [
  { title: "About", href: "about/", source: aboutPage },
  { title: "Documentation", href: "documentation/", source: documentationPage },
  { title: "Contact", href: "contact/", source: contactPage },
  { title: "Donate", href: "donate/", source: donatePage },
];

const markdownToText = (markdown: string) =>
  markdown
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/[#*_`~>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const GET: APIRoute = async () => {
  const books = [
    ...(await getCollection("novusordo-eng")),
    ...(await getCollection("novusordo-lat")),
    ...(await getCollection("novusordo-ita")),
    ...(await getCollection("novusordo-chi")),
    ...(await getCollection("tridentine")),
    ...(await getCollection("anglican-ordinariate-use")),
    ...(await getCollection("ambrosian")),
    ...(await getCollection("lyonese")),
    ...(await getCollection("sarum")),
  ];

  const documents = [
    {
      title: "Home",
      description: "Browse the Order of Holy Mass collection.",
      href: "",
      content: "Order of Holy Mass The collection",
    },
    ...pageDocuments.map(({ title, href, source }) => ({
      title,
      description: "",
      href,
      content: markdownToText(source),
    })),
    ...books.map((book) => {
      if (typeof book.body !== "string") {
        throw new Error(`Missing Markdown content for ${book.collection}/${book.id}.`);
      }

      return {
        title: book.data.title,
        description: book.data.description,
        href: `${book.collection}/${book.id}/`,
        content: markdownToText(book.body),
      };
    }),
  ];

  return new Response(JSON.stringify(documents), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
