import {
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { basePath, gitConfig } from "@/lib/shared";

export function PageActions({
  section,
  slugs,
  path,
}: {
  section: string;
  slugs: string[];
  path: string;
}) {
  const markdownUrl = `${basePath}/llms.mdx/${[section, ...slugs].join("/")}/content.md`;
  return (
    <div className="flex flex-row gap-2 items-center border-b pb-6">
      <MarkdownCopyButton markdownUrl={markdownUrl} />
      <ViewOptionsPopover
        markdownUrl={markdownUrl}
        githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/${section}/${path}`}
      />
    </div>
  );
}
