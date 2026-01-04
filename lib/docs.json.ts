import { getAllSlugs, getDocBySlug } from "./markdown";

export async function getDocsIndex() {
  const slugs = getAllSlugs();

  const docs = await Promise.all(
    slugs.map(async (slug) => {
      const doc = await getDocBySlug(slug);
      return {
        slug,
        title: doc.frontmatter.title || slug,
      };
    })
  );

  return docs;
}
