import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import Link from "next/link";

import type { GuideBodyBlock, SanityGuideImage } from "@/lib/sanity/queries";

const components: PortableTextComponents<GuideBodyBlock> = {
  block: {
    normal: ({ children }) => (
      <p className="my-5 text-[1.0625rem] leading-8 text-[#41536c]">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-12 scroll-mt-24 text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-9 scroll-mt-24 text-xl font-semibold leading-snug text-foreground md:text-2xl">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-3 mt-7 text-lg font-semibold text-foreground">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-9 rounded-r-xl border-l-4 border-primary bg-secondary/70 px-6 py-5 text-lg leading-8 text-secondary-foreground">
        {children}
      </blockquote>
    )
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-6 grid list-disc gap-3 pl-6 text-[1.0625rem] leading-8 text-[#41536c] marker:text-primary">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-6 grid list-decimal gap-3 pl-6 text-[1.0625rem] leading-8 text-[#41536c] marker:font-semibold marker:text-primary">
        {children}
      </ol>
    )
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-2">{children}</li>,
    number: ({ children }) => <li className="pl-2">{children}</li>
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const candidate = typeof value?.href === "string" ? value.href : "";
      const href = ((candidate.startsWith("/") && !candidate.startsWith("//")) || ["https://", "http://", "mailto:", "tel:", "#"].some(prefix => candidate.startsWith(prefix))) ? candidate : "#";

      if (href.startsWith("/")) {
        return (
          <Link href={href} className="font-medium text-primary underline decoration-primary/30 hover:decoration-primary">
            {children}
          </Link>
        );
      }

      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium text-primary underline decoration-primary/30 hover:decoration-primary"
        >
          {children}
        </a>
      );
    }
  },
  types: {
    image: ({ value }) => {
      const image = value as SanityGuideImage;
      if (!image.url) return null;

      const width = image.dimensions?.width ?? 1400;
      const height = image.dimensions?.height ?? 900;

      return (
        <figure className="-mx-2 my-10 sm:-mx-8 md:-mx-14">
          <div className="overflow-hidden rounded-2xl border bg-muted shadow-[0_18px_45px_rgba(20,54,41,0.08)]">
            <Image
              src={image.url}
              alt={image.alt?.trim() || "Illustration for this Service Centre NG guide"}
              width={width}
              height={height}
              quality={90}
              sizes="(min-width: 1024px) 880px, calc(100vw - 32px)"
              className="h-auto w-full object-cover"
            />
          </div>
          {image.caption ? (
            <figcaption className="mt-3 px-2 text-center text-sm leading-6 text-muted-foreground">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    }
  }
};

export function GuideArticleBody({ value, headingAnchors }: { value: GuideBodyBlock[]; headingAnchors?: Record<string, string> }) {
  const articleComponents = headingAnchors ? { ...components, block: { ...components.block as object,
    h2: ({ children, value: block }: { children?: React.ReactNode; value: { _key?: string } }) => <h2 id={headingAnchors[block._key ?? ""]} className="mb-4 mt-12 scroll-mt-24 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{children}</h2>,
  } } : components;
  return <PortableText value={value} components={articleComponents} />;
}
