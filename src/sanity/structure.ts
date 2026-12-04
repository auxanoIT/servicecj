import type { StructureResolver } from "sanity/structure";
import { serviceGroups } from "../data/business";
import { industries } from "../data/industries";
import { blogClusters } from "../data/blog-clusters";

export const structure: StructureResolver = S => {
  const byCluster = blogClusters.map(cluster => S.listItem().id(cluster.slug).title(cluster.title).child(
    S.documentTypeList("guideArticle").title(cluster.title).filter('_type == "guideArticle" && topicCluster._ref == $cluster').params({ cluster: `cluster-${cluster.slug}` }).initialValueTemplates([S.initialValueTemplateItem("article-in-cluster", { clusterId: `cluster-${cluster.slug}`, service: cluster.service })])
  ));
  const byService = serviceGroups.map(item => S.listItem().id(item.slug).title(item.title).child(
    S.documentTypeList("guideArticle").title(item.title).filter('_type == "guideArticle" && $service in services').params({ service: item.slug }).initialValueTemplates([S.initialValueTemplateItem("article-for-service", { service: item.slug })])
  ));
  const byIndustry = industries.map(item => S.listItem().id(item.slug).title(item.title).child(
    S.documentTypeList("guideArticle").title(item.title).filter('_type == "guideArticle" && $industry in industries').params({ industry: item.slug }).initialValueTemplates([S.initialValueTemplateItem("article-for-industry", { industry: item.slug })])
  ));
  return S.list().title("Service Centre NG").items([
  S.listItem().title("Blog & Knowledge Hub").child(S.list().title("Blog & Knowledge Hub").items([
    S.documentTypeListItem("guideArticle").title("All articles"),
    S.documentTypeListItem("topicCluster").title("Topic clusters"),
    S.listItem().title("Pillar guides").child(S.documentTypeList("guideArticle").title("Pillar guides").filter('_type == "guideArticle" && articleRole == "pillar"')),
    S.listItem().title("Supporting articles").child(S.documentTypeList("guideArticle").title("Supporting articles").filter('_type == "guideArticle" && articleRole == "supporting"')),
    S.listItem().title("Needs editorial review").child(S.documentTypeList("guideArticle").title("Needs editorial review").filter('_type == "guideArticle" && editorialStatus == "review"')),
    S.listItem().title("Articles by cluster").child(S.list().title("Articles by cluster").items(byCluster)),
    S.documentTypeListItem("articleAuthor").title("Authors"),
  ])),
  S.listItem().title("Articles by service").child(S.list().title("Articles by service").items(byService)),
  S.listItem().title("Articles by industry").child(S.list().title("Articles by industry").items(byIndustry)),
  S.divider(),
  S.documentTypeListItem("faqItem").title("Service FAQs"),
  S.documentTypeListItem("testimonial").title("Client testimonials"),
  S.documentTypeListItem("leadMagnet").title("Downloadable resources"),
  S.documentTypeListItem("policyPage").title("Policies"),
  S.documentTypeListItem("seoLandingPage").title("Additional landing-page content"),
  ]);
};
