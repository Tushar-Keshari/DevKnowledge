const markdownModules = import.meta.glob("./context/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function parseFrontMatter(rawContent) {
  if (!rawContent.startsWith("---")) {
    return { metadata: {}, content: rawContent };
  }

  const parts = rawContent.split(/^---\s*$/m);
  if (parts.length < 3) {
    return { metadata: {}, content: rawContent };
  }

  const metadata = {};
  parts[1].trim().split("\n").forEach((line) => {
    const separator = line.indexOf(":");
    if (separator === -1) return;

    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    metadata[key] = value;
  });

  return {
    metadata,
    content: parts.slice(2).join("---").trimStart(),
  };
}

function slugFromPath(filePath) {
  const fileName = filePath.split("/").pop().replace(/\.md$/, "");
  return fileName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function headingEntries(content) {
  return [...content.matchAll(/^##\s+(.+)$/gm)].map((match) => {
    const label = match[1].trim();
    const id = label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return [label, `#${id}`];
  });
}

export const posts = Object.entries(markdownModules)
  .map(([filePath, rawContent]) => {
    const { metadata, content } = parseFrontMatter(rawContent);
    const slug = metadata.slug || slugFromPath(filePath);

    return {
      slug,
      title: metadata.title || slug.replace(/-/g, " "),
      category: metadata.category || "Article",
      description: metadata.description || "",
      updated: metadata.updated || "",
      published: metadata.published || "",
      author: metadata.author || "Tushar Keshari",
      order: Number(metadata.order || 0),
      draft: metadata.draft === "true",
      content,
      contents: headingEntries(content),
    };
  })
  .filter((post) => !post.draft)
  .sort((a, b) => {
    const dateDifference = Date.parse(b.published) - Date.parse(a.published);
    if (!Number.isNaN(dateDifference) && dateDifference !== 0) return dateDifference;
    return b.order - a.order;
  });

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug);
}
