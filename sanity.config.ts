import { schemaTypes } from "./src/sanity/schemas";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { structure } from "./src/sanity/structure";

const sanityConfig = defineConfig({
  name: "default",
  title: "Service Centre NG",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "wuqkv16r",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  basePath: process.env.SANITY_STUDIO_BASEPATH ?? "/studio",
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    templates: previous => [...previous,
      { id: "article-in-cluster", title: "Article in this cluster", schemaType: "guideArticle", parameters: [{ name: "clusterId", type: "string" }, { name: "service", type: "string" }], value: ({ clusterId, service }: { clusterId: string; service: string }) => ({ topicCluster: { _type: "reference", _ref: clusterId }, services: [service], articleRole: "supporting", editorialStatus: "draft", author: "Service Centre NG Team", indexStatus: "index" }) },
      { id: "article-for-service", title: "Article for this service", schemaType: "guideArticle", parameters: [{ name: "service", type: "string" }], value: ({ service }: { service: string }) => ({ services: [service], articleRole: "supporting", editorialStatus: "draft", author: "Service Centre NG Team", indexStatus: "index" }) },
      { id: "article-for-industry", title: "Article for this industry", schemaType: "guideArticle", parameters: [{ name: "industry", type: "string" }], value: ({ industry }: { industry: string }) => ({ industries: [industry], articleRole: "supporting", editorialStatus: "draft", author: "Service Centre NG Team", indexStatus: "index" }) },
    ],
  }
});

export default sanityConfig;
