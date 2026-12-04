import { defineField, defineType } from "sanity";

export const articleAuthor = defineType({
  name: "articleAuthor", title: "Article Author", type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: Rule => Rule.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "bio", type: "text", rows: 3, description: "Use factual experience and qualifications only." }),
    defineField({ name: "image", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string", validation: Rule => Rule.required() })] }),
  ],
});
