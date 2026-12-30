"use client";

import { useEffect } from "react";
import Link from "next/link";
import { business } from "../../lib/business";
import { useSearchParams } from "next/navigation";
import {
  ApiError,
  detailUrl,
  enquiryUrl,
  get,
  list,
  moveLabel,
  type Area,
  type Blog,
  type Faq,
  type Move,
  type MoveType,
  type Service,
  type Testimonial,
} from "../../lib/olympia-cms";
import { LoadState, useCms, useContact } from "./data";
import { ArticleBody, Cards, FaqList, Hero, Picture, Shell } from "./ui";

const categories = [
  {
    type: "domestic",
    title: "Domestic Relocation",
    intro: "Explore packing and moving services for your move within India.",
    image: "/hero.webp",
  },
  {
    type: "international",
    title: "International Relocation",
    intro: "Explore services for a move between India and another country.",
    image: "/international-port.webp",
  },
] as const;
const category = (type: MoveType) =>
  categories.find((item) => item.type === type)!;
const serviceCard = (entry: Service) => ({
  ...entry,
  title: entry.name,
  description: entry.shortDescription,
});
const blogCard = (entry: Blog) => ({
  ...entry,
  description: entry.excerpt,
  image: entry.coverImage,
});
const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });

export function ServicesIndex() {
  return (
    <Shell>
      <Hero
        title="Relocation Services"
        intro="Choose the type of move you’re planning."
      />
      <div className="wrap oc-section oc-grid oc-grid-two">
        {categories.map((item) => (
          <article className="oc-card" key={item.type}>
            <Picture image={{ url: item.image }} />
            <div className="oc-card-copy">
              <h2>{item.title}</h2>
              <p>{item.intro}</p>
              <Link className="oc-text-link" href={"/services/" + item.type}>
                Explore services →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}

export function ServiceListing({ type }: { type: MoveType }) {
  const meta = category(type);
  const path = "services?type=" + type;
  const state = useCms((signal) => list<Service>(path, signal), path);
  return (
    <Shell>
      <Hero
        title={meta.title}
        intro={meta.intro}
        image={{ url: meta.image }}
        back={{ href: "/services", label: "All services" }}
      />
      <section className="wrap oc-section">
        <h2>Services for your move</h2>
        <LoadState {...state} />
        {state.data &&
          (state.data.length ? (
            <Cards items={state.data.map(serviceCard)} />
          ) : (
            <p>No {type} services are published at the moment.</p>
          ))}
      </section>
    </Shell>
  );
}

// Apne existing imports (useCms, list, Service, Link, Picture, LoadState,
// detailUrl, categories) waise hi upar rakho, aur ye line add karo.
// Agar file me "use client" nahi hai to sabse upar add karo.
import { useCallback, useRef, useState, type ReactNode } from "react";

function ServiceSlider({ label, children }: { label: string; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, children]);

  function scroll(direction: -1 | 1) {
    const el = trackRef.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  }

  const button =
    "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-lg font-bold text-[#102440] shadow-lg ring-1 ring-black/10 hover:bg-[#edf5ff] focus-visible:outline-2 focus-visible:outline-[#1754d1]";

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {canPrev && (
        <button type="button" aria-label={`Previous ${label} service`} onClick={() => scroll(-1)} className={`${button} left-2`}>
          <span aria-hidden="true">←</span>
        </button>
      )}
      {canNext && (
        <button type="button" aria-label={`Next ${label} service`} onClick={() => scroll(1)} className={`${button} right-2`}>
          <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  );
}

export function CmsServiceCards() {
  const state = useCms(
    (signal) =>
      Promise.all(
        categories.map((category) =>
          list<Service>(`services?type=${category.type}`, signal),
        ),
      ),
    "home-services-by-category",
  );

  return (
    <div>
      <LoadState {...state} />

      <div className="grid gap-5 lg:grid-cols-2">
        {categories.map((category, index) => {
          const services = state.data?.[index];
          const headingId = `home-${category.type}-services-heading`;

          return (
            <section
              key={category.type}
              aria-labelledby={headingId}
              className="flex min-w-0 flex-col rounded-2xl border border-[var(--line)] bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3
                  id={headingId}
                  className='font-["Barlow_Condensed"] text-3xl font-bold leading-none text-[#102440] sm:text-4xl'
                >
                  {category.title}
                </h3>
                <Link
                  href={`/services/${category.type}`}
                  aria-label={`View all ${category.type} services`}
                  className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-[#102440] px-4 text-sm font-bold text-[#102440] hover:bg-[#102440] hover:text-white"
                >
                  View all
                </Link>
              </div>

              {!!services?.length && (
                <ServiceSlider label={category.type}>
                  {services.map((service) => (
                    <Link
                      key={service.id}
                      href={detailUrl("service", service.slug)}
                      className="group relative isolate flex h-48 w-[78%] shrink-0 snap-start items-end overflow-hidden rounded-xl bg-[#102440] p-4 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:w-[calc((100%-0.75rem)/2)]"
                    >
                      <Picture
                        image={service.image ?? service.bannerImage ?? { url: category.image }}
                        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-linear-to-t from-[#102440] via-[#102440]/30 to-transparent"
                      />
                      <span className="min-w-0 break-words text-base font-bold leading-tight">
                        {service.name}
                      </span>
                    </Link>
                  ))}
                </ServiceSlider>
              )}

              {services?.length === 0 && (
                <p className="text-sm text-[var(--slate)]">
                  Services for this category will appear once published.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

// export function CmsServiceCards() {
//   const state = useCms(
//     (signal) =>
//       Promise.all(
//         categories.map((category) =>
//           list<Service>(`services?type=${category.type}`, signal),
//         ),
//       ),
//     "home-services-by-category",
//   );

//   function scrollSlider(trackId: string, direction: -1 | 1) {
//     const track = document.getElementById(trackId);
//     const firstCard = track?.firstElementChild;

//     if (!track || !firstCard) return;

//     const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
//     const cardWidth = firstCard.getBoundingClientRect().width;
//     const reducedMotion = window.matchMedia(
//       "(prefers-reduced-motion: reduce)",
//     ).matches;

//     track.scrollBy({
//       left: direction * (cardWidth + gap),
//       behavior: reducedMotion ? "instant" : "smooth",
//     });
//   }

//   return (
//     <div>
//       <LoadState {...state} />

//       <div className="grid gap-5 lg:grid-cols-2">
//         {categories.map((category, index) => {
//           const services = state.data?.[index];
//           const trackId = `home-${category.type}-services-track`;
//           const headingId = `home-${category.type}-services-heading`;

//           return (
//             <section
//               key={category.type}
//               aria-labelledby={headingId}
//               className="min-w-0 rounded-2xl border border-[var(--line)] bg-white p-4 shadow-sm sm:p-5"
//             >
//               <div className="mb-4 flex items-center justify-between gap-3">
//                 <h3
//                   id={headingId}
//                   className='font-["Barlow_Condensed"] text-3xl font-bold leading-none text-[#102440] sm:text-4xl'
//                 >
//                   {category.title}
//                 </h3>

//                 {!!services && services.length > 1 && (
//                   <div className="flex shrink-0 gap-2">
//                     <button
//                       type="button"
//                       aria-controls={trackId}
//                       aria-label={`Previous ${category.type} service`}
//                       onClick={() => scrollSlider(trackId, -1)}
//                       className="grid size-11 place-items-center rounded-full border border-[var(--line)] text-lg text-[#102440] hover:bg-[#edf5ff]"
//                     >
//                       <span aria-hidden="true">←</span>
//                     </button>

//                     <button
//                       type="button"
//                       aria-controls={trackId}
//                       aria-label={`Next ${category.type} service`}
//                       onClick={() => scrollSlider(trackId, 1)}
//                       className="grid size-11 place-items-center rounded-full border border-[var(--line)] text-lg text-[#102440] hover:bg-[#edf5ff]"
//                     >
//                       <span aria-hidden="true">→</span>
//                     </button>
//                   </div>
//                 )}
//               </div>

//               {!!services?.length && (
//                 <div
//                   id={trackId}
//                   className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-3 pt-1 [scroll-padding-inline:0.25rem] [scrollbar-width:thin]"
//                 >
//                   {services.map((service) => (
//                     <Link
//                       key={service.id}
//                       href={detailUrl("service", service.slug)}
//                       className="group relative isolate flex h-40 w-[min(78%,220px)] shrink-0 snap-start items-end overflow-hidden rounded-xl bg-[#102440] p-3 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1754d1] sm:h-44 sm:w-[230px]"
//                     >
//                       <Picture
//                         image={
//                           service.image ??
//                           service.bannerImage ?? { url: category.image }
//                         }
//                         className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
//                       />

//                       <div
//                         aria-hidden="true"
//                         className="absolute inset-0 -z-10 bg-linear-to-t from-[#102440] via-[#102440]/20 to-transparent"
//                       />

//                       <span className="flex w-full items-end justify-between gap-2 text-sm font-bold leading-tight">
//                         <span className="min-w-0 break-words">{service.name}</span>
//                         <span aria-hidden="true" className="shrink-0">
//                           →
//                         </span>
//                       </span>
//                     </Link>
//                   ))}
//                 </div>
//               )}

//               {services?.length === 0 && (
//                 <p className="mb-4 text-sm text-[var(--slate)]">
//                   Services for this category will appear once published.
//                 </p>
//               )}

//               <div className="mt-3 border-t border-[var(--line)] pt-4">
//                 <Link
//                   href={`/services/${category.type}`}
//                   className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#102440] px-4 py-2 text-sm font-bold text-white hover:bg-[#1e4067]"
//                 >
//                   View All {category.type === "domestic" ? "Domestic" : "International"} Services
//                   <span aria-hidden="true">→</span>
//                 </Link>
//               </div>
//             </section>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

export function LatestBlogs() {
  const state = useCms(
    (signal) => list<Blog>("blogs", signal, 3),
    "home-blogs",
  );
  if (state.data?.length === 0) return null;
  return (
    <section
      className="wrap oc-section oc-home-showcase"
      aria-labelledby="home-blog-heading"
    >
      <h2 id="home-blog-heading">Latest moving guides</h2>
      <LoadState {...state} />
      {state.data && <Cards items={state.data.map(blogCard)} kind="article" />}
      <div className="oc-actions">
        <Link className="button outline" href="/blog">
          View All Articles
        </Link>
      </div>
    </section>
  );
}

// export function BlogIndex() {
//   const state = useCms((signal) => list<Blog>("blogs", signal), "blogs");
//   return (
//     <Shell>
//       <Hero
//         title="Moving Guides"
//         intro="Read Olympia’s latest articles on packing and planning a move."
//       />
//       <section className="wrap oc-section">
//         <h2>Latest articles</h2>
//         <LoadState {...state} />
//         {state.data &&
//           (state.data.length ? (
//             <Cards items={state.data.map(blogCard)} kind="article" />
//           ) : (
//             <p>No articles are published yet.</p>
//           ))}
//       </section>
//     </Shell>
//   );
// }

export function BlogIndex() {
  const state = useCms(signal => list<Blog>('blogs', signal), 'blogs');

  return (
    <Shell>
      <header className="bg-[#102440] text-white">
        <div className="wrap py-9 sm:py-12">
          <h1 className='font-["Barlow_Condensed"] text-5xl font-bold leading-none sm:text-6xl'>
            Moving Guides
          </h1>
          <p className="mt-4 max-w-xl text-white/90">
            Practical tips for packing, planning and settling into your next move.
          </p>
        </div>
      </header>

      <section
        className="wrap py-10 sm:py-14"
        aria-labelledby="blog-list-heading"
      >
        <h2 id="blog-list-heading" className="mb-6 text-2xl font-bold">
          Latest Articles
        </h2>

        <LoadState {...state} />

        {state.data &&
          (state.data.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {state.data.map(post => {
                const href = detailUrl('article', post.slug);

                return (
                  <article key={post.id} className="oc-card w-full max-w-[420px]">
                    {post.coverImage && (
                      <Link
                        href={href}
                        aria-label={post.title}
                        className="group block aspect-video overflow-hidden bg-[#eaf2fb]"
                      >
                        <Picture
                          image={post.coverImage}
                          className="block h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
                        />
                      </Link>
                    )}

                    <div className="flex flex-1 flex-col gap-3 p-5">
                      {post.publishDate && (
                        <time
                          dateTime={post.publishDate}
                          className="text-sm text-[var(--slate)]"
                        >
                          {dateFormat.format(new Date(post.publishDate))}
                        </time>
                      )}

                      <h3 className="break-words">
                        <Link href={href} className="hover:underline">
                          {post.title}
                        </Link>
                      </h3>

                      {post.excerpt && (
                        <p className="line-clamp-3 text-sm">{post.excerpt}</p>
                      )}

                      <Link
                        href={href}
                        aria-label={`Read ${post.title}`}
                        className="oc-text-link mt-auto inline-flex min-h-11 w-fit items-center text-sm"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p>No articles are published yet.</p>
          ))}
      </section>
    </Shell>
  );
}

function useArticleMetadata(item: Service | Blog | undefined) {
  useEffect(() => {
    if (!item) return;
    let previousTitle = document.title;
    let previousDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )?.content;
    const title =
      item.seoTitle ||
      ("name" in item ? item.name : item.title) + " | Olympia Relocare";
    const description =
      item.seoDescription ||
      ("shortDescription" in item ? item.shortDescription : item.excerpt);
    function apply() {
      if (document.title !== title) {
        previousTitle = document.title;
        document.title = title;
      }
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (meta && meta.content !== description) {
        previousDescription = meta.content;
        meta.content = description;
      }
    }
    apply();
    // Next can finish installing static route metadata after the CMS response.
    const observer = new MutationObserver(apply);
    observer.observe(document.head, {
      childList: true,
      characterData: true,
      subtree: true,
      attributeFilter: ["content"],
    });
    return () => {
      observer.disconnect();
      if (document.title === title) document.title = previousTitle;
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]',
      );
      if (meta?.content === description)
        meta.content = previousDescription ?? "";
    };
  }, [item]);
}

function ServiceFaq({ slug }: { slug: string }) {
  const path = "faqs?serviceSlug=" + encodeURIComponent(slug);
  const state = useCms((signal) => list<Faq>(path, signal), path);
  if (state.data?.length === 0) return null;
  return (
    <section className="oc-block">
      <h2>Questions about this service</h2>
      <LoadState {...state} />
      {state.data && <FaqList items={state.data} />}
    </section>
  );
}

function Detail<T extends Service | Blog>({
  slug,
  kind,
  children,
}: {
  slug: string;
  kind: "services" | "blogs";
  children: (item: T) => ReactNode;
}) {
  const path = kind + "/" + encodeURIComponent(slug);
  const state = useCms((signal) => get<T>(path, signal), path);
  useArticleMetadata(state.data);
  if (state.data) return <>{children(state.data)}</>;
  if (state.error instanceof ApiError && state.error.status === 404)
    return <MissingDetail kind={kind} />;
  return (
    <div className="wrap oc-section">
      <LoadState {...state} />
    </div>
  );
}

function MissingDetail({ kind }: { kind: "services" | "blogs" }) {
  return (
    <Hero
      title={
        kind === "services" ? "Service unavailable" : "Article unavailable"
      }
      intro="This page may have moved or may no longer be published."
      back={{
        href: kind === "services" ? "/services" : "/blog",
        label: "Back to listing",
      }}
    />
  );
}


//Recent Blogs

function RecentBlogs({ currentSlug }: { currentSlug: string }) {
  const state = useCms(
    (signal) => list<Blog>("blogs", signal, 6),
    "recent-blogs",
  );

  // jo blog khula hai use list se hata do
  const posts = state.data
    ?.filter((post) => post.slug !== currentSlug)
    .slice(0, 5);

  if (posts?.length === 0) return null;

  return (
    <aside
      aria-labelledby="recent-blogs-heading"
      className="rounded-2xl border border-[var(--line)] bg-white p-4 lg:sticky lg:top-24"
    >
      <h2 id="recent-blogs-heading" className="mb-4 text-xl font-bold text-[#102440]">
        Recent Blogs
      </h2>

      <LoadState {...state} />

      <ul className="divide-y divide-[var(--line)]">
        {posts?.map((post) => (
          <li key={post.id} className="py-3 first:pt-0 last:pb-0">
            <Link
              href={detailUrl("article", post.slug)}
              className="group flex items-center gap-3"
            >
              {post.coverImage && (
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-[#eaf2fb]">
                  <Picture
                    image={post.coverImage}
                    className="block h-full w-full object-cover"
                  />
                </div>
              )}
              <span className="line-clamp-3 min-w-0 break-words text-sm font-bold leading-snug text-[#102440] group-hover:underline">
                {post.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}


export function ArticleDetailPage({ kind }: { kind: "services" | "blogs" }) {
  const slug = useSearchParams().get("slug") || "";
  const valid = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 120;
  if (!valid)
    return (
      <Shell>
        <MissingDetail kind={kind} />
      </Shell>
    );
  return (
    <Shell>
      {kind === "services" ? (
        <Detail<Service> slug={slug} kind={kind}>
          {(service) => {
            const type =
              service.moveTypes.length === 1 ? service.moveTypes[0] : undefined;
            const quote = enquiryUrl(service.slug, type);
            return (
              <>
                <Hero
                  title={service.headline || service.name}
                  intro={service.shortDescription}
                  image={service.bannerImage || service.image}
                  back={{
                    href: type ? "/services/" + type : "/services",
                    label: type ? category(type).title : "All services",
                  }}
                >
                  <div className="oc-actions">
                    <Link className="button primary" href={quote}>
                      {service.ctaLabel || "Request a Quote"}
                    </Link>
                  </div>
                </Hero>
                <div className="wrap oc-section oc-detail">
                  <div className="oc-detail-content">
                    <ArticleBody html={service.bodyHtml} text={service.body} />
                    {!!service.photos?.length && (
                      <section className="oc-block">
                        <h2>Service gallery</h2>
                        <div className="oc-grid oc-gallery">
                          {service.photos.map((image, index) => (
                            <Picture key={image.url + index} image={image} />
                          ))}
                        </div>
                      </section>
                    )}
                    <ServiceFaq slug={service.slug} />
                  </div>
                  <aside className="oc-panel">
                    <h2>Plan your move</h2>
                    <p>
                      {service.moveTypes
                        .map((move) => moveLabel[move])
                        .join(" · ")}
                    </p>
                    <p>
                      Share your route, preferred date and what you need to
                      move.
                    </p>
                    <Link className="button primary" href={quote}>
                      {service.ctaLabel || "Request a Quote"}
                    </Link>
                  </aside>
                </div>
              </>
            );
          }}
        </Detail>
      ) : (
        <Detail<Blog> slug={slug} kind={kind}>
          {/* {(article) => (
            <>
              <Hero
                title={article.title}
                intro={article.excerpt}
                image={article.coverImage}
                back={{ href: "/blog", label: "Moving guides" }}
              />
              <article className="wrap oc-section oc-article">
                {article.publishDate && (
                  <time dateTime={article.publishDate}>
                    {dateFormat.format(new Date(article.publishDate))}
                  </time>
                )}
                <ArticleBody html={article.bodyHtml} text={article.body} />
                <div className="oc-actions">
                  <Link href="/quote" className="button primary">
                    Discuss Your Move
                  </Link>
                </div>
              </article>
            </>
          )} */}
          {article => (
  <>
    <header className="w-full bg-[#102440] text-white">
      <div className="wrap py-9 text-center sm:py-12 lg:py-14">
        <Link
          href="/blog"
          className="inline-flex text-sm font-bold text-[#ffc18c] underline underline-offset-4"
        >
          ← Moving Guides
        </Link>

        <h1 className='mx-auto mt-4 max-w-5xl break-words font-["Barlow_Condensed"] text-[clamp(2.5rem,5vw,4.75rem)] font-bold leading-[1.05]'>
          {article.title}
        </h1>
      </div>
    </header>

    {/* <article className="wrap pt-8 pb-14 sm:pt-12 sm:pb-20">
      {article.coverImage && (
        <figure className="mx-auto mb-8 max-w-[1120px] sm:mb-12">
          <Picture
            image={article.coverImage}
            className="mx-auto block h-auto w-auto max-w-full rounded-xl"
            eager
          />
        </figure>
      )}

      <div className="mx-auto max-w-[760px]">
        {article.publishDate && (
          <time
            dateTime={article.publishDate}
            className="mb-4 block text-sm text-[var(--slate)]"
          >
            {dateFormat.format(new Date(article.publishDate))}
          </time>
        )}

        {article.excerpt && (
          <p className="mb-7 text-lg leading-relaxed text-[var(--slate)]">
            {article.excerpt}
          </p>
        )}

        <ArticleBody html={article.bodyHtml} text={article.body} />

        <div className="oc-actions">
          <Link href="/quote" className="button primary">
            Discuss Your Move
          </Link>
        </div>
      </div>
    </article> */}
    <div className="wrap grid gap-10 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
  <article className="min-w-0">
    {article.coverImage && (
      <figure className="mb-8">
        <Picture
          image={article.coverImage}
          className="mx-auto block h-auto w-auto max-w-full rounded-xl"
          eager
        />
      </figure>
    )}

    <div className="mx-auto max-w-[760px]">
      {article.publishDate && (
        <time
          dateTime={article.publishDate}
          className="mb-4 block text-sm text-[var(--slate)]"
        >
          {dateFormat.format(new Date(article.publishDate))}
        </time>
      )}

      {article.excerpt && (
        <p className="mb-7 text-lg leading-relaxed text-[var(--slate)]">
          {article.excerpt}
        </p>
      )}

      <ArticleBody html={article.bodyHtml} text={article.body} />

      <div className="oc-actions">
        <Link href="/quote" className="button primary">
          Discuss Your Move
        </Link>
      </div>
    </div>
  </article>

  <RecentBlogs currentSlug={article.slug} />
</div>
  </>
)}
        </Detail>
      )}
    </Shell>
  );
}

export function GeneralFaq({ home = false }: { home?: boolean }) {
  const state = useCms(
    (signal) => list<Faq>("faqs", signal, home ? 5 : undefined),
    home ? "home-faqs" : "faqs",
  );
  return (
    <div>
      <LoadState {...state} />
      {state.data &&
        (state.data.length ? (
          <FaqList items={state.data} />
        ) : (
          <p>No questions are published yet.</p>
        ))}
      {home && (
        <div className="oc-actions">
          <Link href="/faq" className="oc-text-link">
            View all FAQs →
          </Link>
        </div>
      )}
    </div>
  );
}

export function FaqPage() {
  return (
    <Shell>
      <Hero
        title="Frequently Asked Questions"
        intro="Answers to common questions about planning a move."
      />
      <section className="wrap oc-section oc-article">
        <GeneralFaq />
      </section>
    </Shell>
  );
}

export function AreaPage() {
  const state = useCms(
    async (signal) =>
      Promise.all(
        categories.map((item) =>
          list<Area>("service-areas?type=" + item.type, signal),
        ),
      ),
    "service-areas",
  );
  return (
    <Shell>
      <Hero
        title="Service Areas"
        intro="Browse the locations and services published by Olympia."
      />
      <div className="wrap oc-section">
        <LoadState {...state} />
        {state.data?.map((areas, index) => (
          <section className="oc-block" key={categories[index].type}>
            <h2>{categories[index].title}</h2>
            {areas.length ? (
              <div className="oc-grid">
                {areas.map((area) => (
                  <article className="oc-panel" key={area.id}>
                    <h3>{area.name}</h3>
                    {area.description && <p>{area.description}</p>}
                    {!!area.services?.length && (
                      <ul>
                        {area.services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              className="oc-text-link"
                              href={detailUrl("service", service.slug)}
                            >
                              {service.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p>No service areas are published for this move type.</p>
            )}
          </section>
        ))}
      </div>
    </Shell>
  );
}

export function Reviews({ featured = false }: { featured?: boolean }) {
  const path = featured ? "testimonials?featured=true" : "testimonials";
  const state = useCms(async (signal) => {
    const items = await list<Testimonial>(
      path,
      signal,
      featured ? 3 : undefined,
    );
    if (!featured || items.length >= 3) return items;
    const recent = await list<Testimonial>("testimonials", signal, 3);
    const featuredIds = new Set(items.map((item) => item.id));
    return [
      ...items,
      ...recent.filter((item) => !featuredIds.has(item.id)),
    ].slice(0, 3);
  }, path);
  if (featured && state.data?.length === 0) return null;
  return (
    <section className="wrap oc-section oc-home-showcase">
      <h2>Customer feedback</h2>
      <LoadState {...state} />
      {state.data &&
        (state.data.length ? (
          <div className="oc-grid">
            {state.data.map((item) => (
              <figure className="oc-panel" key={item.id}>
                {item.rating != null && (
                  <p
                    className="oc-rating"
                    aria-label={item.rating + " out of 5"}
                  >
                    {item.rating}/5
                  </p>
                )}
                <blockquote>{item.feedback}</blockquote>
                <figcaption>{item.customerName}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p>No testimonials are published yet.</p>
        ))}
      {featured && (
        <div className="oc-actions">
          <Link className="button outline" href="/testimonials">
            View All Testimonials
          </Link>
        </div>
      )}
    </section>
  );
}

// export function RecentMoves({ featured = false }: { featured?: boolean }) {
//   const path = featured ? "recent-moves?featured=true" : "recent-moves";
//   const state = useCms(
//     (signal) => list<Move>(path, signal, featured ? 3 : undefined),
//     path,
//   );
//   if (featured && (state.error || state.data?.length === 0)) return null;
//   return (
//     <section className="wrap oc-section">
//       <h2>Completed relocations</h2>
//       <LoadState {...state} />
//       {state.data &&
//         (state.data.length ? (
//           <div className="oc-grid">
//             {state.data.map((move) => (
//               <article className="oc-card" key={move.id}>
//                 <Picture image={move.photos?.[0]} />
//                 <div className="oc-card-copy">
//                   <h3>{move.title}</h3>
//                   <p>
//                     {moveLabel[move.moveType]} · {move.originCity} →{" "}
//                     {move.destinationCity}
//                   </p>
//                   <p>{move.description}</p>
//                   {!!move.photos?.slice(1).length && (
//                     <div className="oc-move-photos">
//                       {move.photos.slice(1).map((image, index) => (
//                         <Picture key={image.url + index} image={image} />
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               </article>
//             ))}
//           </div>
//         ) : (
//           <p>No completed moves are published yet.</p>
//         ))}
//     </section>
//   );
// }

function MoveCard({ move }: { move: Move }) {
  const photos = move.photos ?? [];
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const isLong = (move.description?.length ?? 0) > 120;

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eaf2fb]">
        <Picture
          image={photos[active] ?? photos[0]}
          className="absolute inset-0 h-full! w-full! object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#102440] shadow">
          {moveLabel[move.moveType]}
        </span>
      </div>

      {photos.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-4 pt-3 pb-1">
          {photos.map((image, index) => (
            <button
              key={image.url + index}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1} of ${move.title}`}
              aria-pressed={active === index}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                active === index
                  ? "border-[#1754d1]"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Picture
                image={image}
                className="absolute inset-0 h-full! w-full! object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="break-words text-lg font-bold leading-snug text-[#102440]">
          {move.title}
        </h3>

        <p className="text-sm font-bold text-[#1754d1]">
          {move.originCity} <span aria-label="to">→</span> {move.destinationCity}
        </p>

        {move.description && (
          <p
            className={`break-words text-sm leading-relaxed text-[var(--slate)] ${
              expanded ? "" : "line-clamp-3"
            }`}
          >
            {move.description}
          </p>
        )}

        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="w-fit text-sm font-bold text-[#102440] underline underline-offset-4"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </article>
  );
}

export function RecentMoves({ featured = false }: { featured?: boolean }) {
  const path = featured ? "recent-moves?featured=true" : "recent-moves";
  const state = useCms(
    (signal) => list<Move>(path, signal, featured ? 3 : undefined),
    path,
  );
  if (featured && (state.error || state.data?.length === 0)) return null;

  return (
    <section className="wrap oc-section">
      <h2 className="mb-6">Completed relocations</h2>
      <LoadState {...state} />
      {state.data &&
        (state.data.length ? (
          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {state.data.map((move) => (
              <MoveCard key={move.id} move={move} />
            ))}
          </div>
        ) : (
          <p>No completed moves are published yet.</p>
        ))}
    </section>
  );
}

export function ContactInfo() {
  const data = useContact();
  return (
    <aside className="oc-panel">
      <h2>Contact Olympia</h2>
      <p>
        <a className="oc-text-link" href={data.call}>
          {data.phone}
        </a>
      </p>
      {data.email && (
        <p>
          <a className="oc-text-link" href={"mailto:" + data.email}>
            {data.email}
          </a>
        </p>
      )}
      {data.address && <p>{data.address}</p>}
      <div className="oc-actions">
        <a className="button outline" href={data.whatsapp}>
          WhatsApp
        </a>
        <a className="button outline" href={data.maps}>
          Google Maps
        </a>
      </div>
    </aside>
  );
}

export function HomeLocation() {
  const contact = useContact();
  return (
    <>
      <div>
        <h2 id="location-heading">Find Olympia.</h2>
        <p>{contact.address || business.listing}</p>
        <a
          className="button outline"
          href={contact.maps}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      </div>
      {contact.maps === business.maps && (
        <div className="map-panel">
          <iframe
            title="Olympia Movers and Packers on Google Maps"
            src={business.mapEmbed}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
    </>
  );
}

export function HomeCall() {
  const contact = useContact();
  return (
    <a style={{
      color:"white"
    }} className="hero-call" href={contact.call}>
      Call {contact.phone}
    </a>
  );
}
