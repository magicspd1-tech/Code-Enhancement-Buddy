const modules = import.meta.glob(
  "../../../../attached_assets/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

const imageMap: Record<string, string> = {};
for (const [filePath, url] of Object.entries(modules)) {
  const filename = filePath.split("/").pop() ?? "";
  const stem = filename.replace(/\.[^.]+$/, "");
  const slug = stem.split("_")[0].toLowerCase();
  if (slug && !imageMap[slug]) {
    imageMap[slug] = url;
  }
}

export function getCarImage(slug?: string): string | undefined {
  if (!slug) return undefined;
  return imageMap[slug.toLowerCase()];
}
