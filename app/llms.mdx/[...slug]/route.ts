import { source, git, front } from "@/lib/source";
import { notFound } from "next/navigation";

export const dynamic = "force-static";

const loaders = { lpic1: source, git, front };

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  // last segment is always "content.md" so files never collide with folders
  const [section, ...slug] = (await params).slug.slice(0, -1);
  const page = loaders[section as keyof typeof loaders]?.getPage(slug);
  if (!page) notFound();

  const text = await page.data.getText("raw");
  return new Response(text, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

export function generateStaticParams() {
  return Object.entries(loaders).flatMap(([section, loader]) =>
    loader.getPages().map((page) => ({ slug: [section, ...page.slugs, "content.md"] })),
  );
}
