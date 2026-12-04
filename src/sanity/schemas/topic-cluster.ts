import { defineField, defineType } from "sanity";
import { serviceGroups } from "../../data/business";

export const topicCluster = defineType({
  name: "topicCluster", title: "Blog Topic Cluster", type: "document",
  fields: [
    defineField({ name: "title", title: "Cluster name", type: "string", validation: Rule => Rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: Rule => Rule.required() }),
    defineField({ name: "description", title: "Reader-facing introduction", type: "text", rows: 3, validation: Rule => Rule.required().max(350) }),
    defineField({ name: "primaryKeyword", title: "Main search topic", type: "string" }),
    defineField({ name: "services", title: "Related services", type: "array", of: [{ type: "string" }], options: { list: serviceGroups.map(item => ({ title: item.title, value: item.slug })) }, validation: Rule => Rule.unique() }),
    defineField({ name: "readerQuestions", title: "Questions this cluster should answer", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "editorialNotes", title: "Internal planning notes", type: "text", description: "For editors. Not displayed on the website." }),
  ],
  preview: { select: { title: "title", subtitle: "primaryKeyword" } },
});
