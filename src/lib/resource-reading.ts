import type { GuideBodyBlock } from "./sanity/queries";

export function prepareArticleReading(value: GuideBodyBlock[]) {
  const body = value.map((block, index) => ({ ...block, _key: block._key || `article-block-${index}` }));
  const sections = body.flatMap((block, index) => {
    if (block._type !== "block" || !("style" in block) || block.style !== "h2" || !("children" in block)) return [];
    const title = block.children.map(child => "text" in child ? child.text : "").join("").trim();
    return title ? [{ key: block._key, title, id: `guide-section-${index}` }] : [];
  });
  return { body, sections, headingAnchors: Object.fromEntries(sections.map(section => [section.key, section.id])) };
}
