import Header2 from "@/components/headers/Header2";
import Newsletter from "@/components/blog/Newsletter";
import Footer1 from "@/components/footers/Footer1";
import BlogDetails1 from "@/components/blog/BlogDetails1";
import { getBlogBySlug, isSwedishSlug } from "@/data/blogs";
import {
  canonicalFor,
  canonicalForLanguagePaths,
  defaultSiteMetadata,
} from "@/data/pageMeta";
import { notFound, redirect } from "next/navigation";

export async function generateMetadata(props) {
  const params = await props.params;
  const slug = params.slug;
  const blogItem = getBlogBySlug(slug);

  if (!blogItem) {
    return {
      ...defaultSiteMetadata,
      alternates: canonicalFor(`/blogg/${slug}`),
    };
  }

  const onSwedishSlug = isSwedishSlug(blogItem, slug);

  // A post with its own Swedish URL pairs the two paths through hreflang;
  // every other post keeps one path and varies by `?lang=`.
  const alternates = blogItem.slugSv
    ? canonicalForLanguagePaths({
        current: onSwedishSlug
          ? `/blogg/${blogItem.slugSv}`
          : `/blogg/${blogItem.slug}`,
        en: `/blogg/${blogItem.slug}`,
        sv: `/blogg/${blogItem.slugSv}`,
      })
    : canonicalFor(`/blogg/${blogItem.slug}`);

  const preferSwedish = onSwedishSlug || !blogItem.slugSv;

  return {
    title:
      (preferSwedish ? blogItem.metaTitleSv : blogItem.metaTitle) ||
      blogItem.metaTitle ||
      blogItem.metaTitleSv ||
      blogItem.title ||
      defaultSiteMetadata.title,
    description:
      (preferSwedish
        ? blogItem.metaDescriptionSv
        : blogItem.metaDescription) ||
      blogItem.metaDescription ||
      blogItem.metaDescriptionSv ||
      blogItem.desc ||
      defaultSiteMetadata.description,
    alternates,
  };
}

export default async function BlogPostPage(props) {
  const params = await props.params;
  const slug = params.slug;
  const blogItem = getBlogBySlug(slug);

  if (!blogItem) {
    notFound();
  }

  // The Swedish slug is a real URL of its own, so it is served, not redirected.
  if (String(slug) !== blogItem.slug && !isSwedishSlug(blogItem, slug)) {
    redirect(`/blogg/${blogItem.slug}`);
  }

  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header2 />
        <div id="wrapper" className="wrap">
          <BlogDetails1 blogItem={blogItem} />
          <Newsletter />
        </div>
        <Footer1 />
      </div>
    </>
  );
}
