import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import sanitize from "sanitize-html";

export interface DocData {
  frontmatter: {
    title: string;
    description?: string;
  };
  htmlContent: string;
  slug: string;
}

const contentDir = path.join(process.cwd(), "content");

export function getAllSlugs(): string[] {
  if (!fs.existsSync(contentDir)) return [];

  return fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => file.replace(".md", ""));
}

export async function getDocBySlug(
  slug: string = "getting-started"
): Promise<DocData> {
  slug = slug?.trim() || "getting-started";

  const filePath = path.join(contentDir, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return {
      frontmatter: { title: "Not Found", description: "" },
      htmlContent: "<p>❌ Documentation page not found.</p>",
      slug,
    };
  }

  const fileContent = fs.readFileSync(filePath, "utf8");

  const { data, content } = matter(fileContent);

  const processed = await remark().use(html).process(content);

  const safeHtml = sanitize(processed.toString(), {
    allowedTags: sanitize.defaults.allowedTags,
    allowedAttributes: sanitize.defaults.allowedAttributes,
  });

  return {
    frontmatter: {
      title: data?.title ?? "Untitled",
      description: data?.description ?? "",
    },
    htmlContent: safeHtml,
    slug,
  };
}
