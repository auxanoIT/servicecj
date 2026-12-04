import { defineField, defineType } from "sanity";
import { industries } from "../../data/industries";
import { serviceGroups } from "../../data/business";

export const guideArticle = defineType({
  name: "guideArticle",
  title: "Blog Article / Guide",
  type: "document",
  initialValue: { articleRole: "supporting", editorialStatus: "draft", indexStatus: "index", author: "Service Centre NG Team" },
  groups: [{ name: "content", title: "Content", default: true }, { name: "cluster", title: "Cluster & audience" }, { name: "seo", title: "Search & answers" }, { name: "publishing", title: "Publishing" }],
  fields: [
    defineField({ name: "articleRole", title: "Article role", type: "string", group: "cluster", options: { list: [{ title: "Pillar guide — covers the main topic", value: "pillar" }, { title: "Supporting article — answers a focused question", value: "supporting" }], layout: "radio" }, validation: Rule => Rule.required() }),
    defineField({ name: "topicCluster", title: "Topic cluster", type: "reference", to: [{ type: "topicCluster" }], group: "cluster", validation: Rule => Rule.required() }),
    defineField({ name: "pillarArticle", title: "Parent pillar guide", type: "reference", to: [{ type: "guideArticle" }], group: "cluster", hidden: ({ document }) => document?.articleRole === "pillar", options: { filter: ({ document }) => ({ filter: 'articleRole == "pillar" && topicCluster._ref == $cluster && !(_id in [$id, $draftId])', params: { cluster: (document.topicCluster as { _ref?: string } | undefined)?._ref ?? "", id: document._id.replace(/^drafts\./, ""), draftId: `drafts.${document._id.replace(/^drafts\./, "")}` } }) }, description: "Choose a published pillar in the same cluster. Supporting articles can also be linked automatically by cluster.", validation: Rule => Rule.custom((value, context) => context.document?.articleRole === "supporting" && !value ? "Add a parent pillar when it is ready." : true).warning() }),
    defineField({ name: "services", title: "Related services", type: "array", group: "cluster", of: [{ type: "string" }], options: { list: serviceGroups.map(item => ({ title: item.title, value: item.slug })) }, validation: Rule => Rule.unique() }),
    defineField({ name: "editorialStatus", title: "Editorial status", type: "string", group: "publishing", options: { list: [{ title: "Draft / outline", value: "draft" }, { title: "Needs review", value: "review" }, { title: "Ready to publish", value: "ready" }] }, description: "Planning label only. Use Sanity’s Publish action to make reviewed content live." }),
    defineField({ name: "editorialBrief", title: "Internal article brief", type: "text", group: "publishing", description: "Outline, intended audience and points to verify. Never displayed publicly." }),
    defineField({ name: "quickAnswer", title: "Short answer", type: "text", rows: 3, group: "seo", description: "Answer the main reader question directly in 1–3 sentences. Displayed above the article body.", validation: Rule => Rule.max(600) }),
    defineField({ name: "metaTitle", title: "SEO title", type: "string", group: "seo", validation: Rule => Rule.max(70) }),
    defineField({ name: "metaDescription", title: "SEO description", type: "text", rows: 3, group: "seo", validation: Rule => Rule.max(170) }),
    defineField({ name: "indexStatus", title: "Search indexing", type: "string", group: "seo", options: { list: [{ title: "Allow indexing", value: "index" }, { title: "Keep out of search", value: "noindex" }], layout: "radio" } }),
    defineField({ name: "authorProfile", title: "Author profile", type: "reference", to: [{ type: "articleAuthor" }], group: "publishing" }),
    defineField({ name: "reviewedAt", title: "Last factual review", type: "datetime", group: "publishing" }),
    defineField({ name: "title", group: "content", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", group: "content", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "excerpt", group: "content", type: "text", validation: (Rule) => Rule.required() }),
    defineField({ name: "coverImage", group: "content", title: "Article cover image", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alternative text", type: "string", validation: Rule => Rule.required() })] }),
    defineField({ name: "industries", group: "cluster", title: "Related industries", type: "array", description: "Published articles appear automatically on the selected industry landing pages. Set a publish date and add article body content.", of: [{ type: "string" }], options: { list: industries.map(item => ({ title: item.title, value: item.slug })) } }),
    defineField({
      name: "body",
      group: "content",
      title: "Article body",
      type: "array",
      validation: Rule => Rule.required().min(1),
      of: [
        {
          type: "block",
          marks: {
            annotations: [
              {
                name: "link",
                title: "Link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL or internal path",
                    type: "string",
                    validation: (Rule) => Rule.required()
                  })
                ]
              }
            ]
          }
        },
        {
          type: "image",
          title: "Article image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alternative text",
              type: "string",
              description: "Describe the image for accessibility and search engines."
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string"
            })
          ]
        }
      ]
    }),
    defineField({ name: "primaryKeyword", group: "seo", type: "string" }),
    defineField({ name: "author", group: "publishing", type: "string", initialValue: "Service Centre NG Team" }),
    defineField({ name: "publishedAt", title: "Publication date", type: "datetime", group: "publishing", validation: Rule => Rule.required(), description: "Future-dated articles stay hidden until this time. Publish after completing the body and review." }),
    defineField({
      name: "relatedPages",
      group: "cluster",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string" })
          ]
        }
      ]
    }),
    defineField({
      name: "faqs",
      group: "seo",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "question", type: "string" }),
            defineField({ name: "answer", type: "text" })
          ]
        }
      ]
    })
  ],
  preview: { select: { title: "title", role: "articleRole", cluster: "topicCluster.title", media: "coverImage" }, prepare: ({ title, role, cluster, media }) => ({ title, subtitle: [role === "pillar" ? "Pillar guide" : "Supporting article", cluster].filter(Boolean).join(" · "), media }) },
});
