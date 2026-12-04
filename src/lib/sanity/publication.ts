export const publishedGuideFilter = `_type == "guideArticle" && !(_id in path("drafts.**")) && defined(title) && defined(slug.current) && defined(excerpt) && defined(publishedAt) && dateTime(publishedAt) <= dateTime(now()) && count(body) > 0`;
export const indexableGuideFilter = `${publishedGuideFilter} && (!defined(indexStatus) || indexStatus == "index")`;
