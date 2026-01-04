import { getAllSlugs, getDocBySlug } from "@/lib/markdown";

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function DocPage({
  params,
}: {
  params: { slug: string };
}) {
  
  const { slug } = params;

  console.log("DEBUG SLUG 👉", slug);

  const doc = await getDocBySlug(slug);

  return (
    <main className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">
        {doc.frontmatter.title}
      </h1>

      <div
        className="prose prose-lg"
        dangerouslySetInnerHTML={{ __html: doc.htmlContent }}
      />
    </main>
  );
}
