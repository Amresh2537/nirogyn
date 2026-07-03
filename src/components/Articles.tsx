import Link from "next/link";
import OptionalImage from "./OptionalImage";
import { getPublishedPosts } from "@/lib/posts";

export default async function Articles() {
  const allPosts = await getPublishedPosts();

  // Get 4 posts from different categories
  const selectedPosts = getPostsFromDifferentCategories(allPosts, 4);

  return (
    <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-16 lg:py-20" id="articles">
      <div className="mx-auto max-w-6xl">
      <div className="mb-10 flex items-end justify-between sm:mb-14">
        <div>
          <div className="inline-flex rounded-full border border-[rgba(26,60,30,0.2)] bg-[rgba(126,200,90,0.14)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--forest)]">Latest</div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--forest)] sm:text-4xl">From Our Blog</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Link href="/blog/gut-brain-axis" className="group relative min-h-[380px] overflow-hidden rounded-3xl border border-[rgba(26,60,30,0.12)] bg-white shadow-[0_18px_45px_rgba(26,60,30,0.08)]" style={{ textDecoration: "none" }}>
          <OptionalImage
            src="/images/blog.jpeg"
            alt="Gut-brain axis serotonin article"
            fill
            sizes="(max-width:900px) 100vw, 55vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(9,20,10,0.9)] via-[rgba(9,20,10,0.38)] to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="mb-3 inline-flex rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">Featured · Mental Health</div>
          <h3 className="text-2xl font-bold leading-tight text-white sm:text-[1.78rem]">
            90% of Your Serotonin Is Made in Your Gut. So Why Are We Treating Anxiety Without Treating the Gut?
          </h3>
          <p className="mt-3 text-sm leading-6 text-white/88 sm:text-base">
            The organ most responsible for producing the chemicals that govern your mood is not your brain — and almost nobody is treating it.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-white/85 sm:text-[0.8rem]">
            <span>Nirogyn Editorial</span>
            <span className="h-1 w-1 rounded-full bg-white/75" />
            8 min read
            <span className="h-1 w-1 rounded-full bg-white/75" />
            Gut-Brain Axis
          </div>
          </div>
        </Link>

        <div className="space-y-3">
          {selectedPosts.map((post, i) => (
            <Link href={`/blog/${post.slug}`} className="flex items-center gap-4 rounded-2xl border border-[rgba(26,60,30,0.12)] bg-white p-3 shadow-[0_8px_24px_rgba(26,60,30,0.06)] transition-transform duration-200 hover:-translate-y-0.5" key={post.id}>
              <div className="w-8 flex-shrink-0 text-sm font-bold text-[var(--sage)]">{String(i + 1).padStart(2, "0")}</div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--forest-mid)]">{post.category || "Wellness"}</div>
                <div className="mt-1 line-clamp-2 text-sm font-semibold leading-5 text-[var(--forest)] sm:text-base">{post.title}</div>
                <div className="mt-1 text-xs text-[var(--text-muted)]">{post.readTime || "Read article"}</div>
              </div>
              <div className="relative h-[62px] w-[62px] flex-shrink-0 overflow-hidden rounded-xl bg-[rgba(126,200,90,0.12)]">
                {post.featuredImage ? (
                  <OptionalImage
                    src={post.featuredImage}
                    alt={post.featuredImageAlt || post.title}
                    fill
                    sizes="60px"
                    className="object-cover"
                  />
                ) : null}
              </div>
            </Link>
          ))}

          {selectedPosts.length === 0 && (
            <div className="flex items-center gap-4 rounded-2xl border border-dashed border-[rgba(26,60,30,0.25)] bg-white/55 p-4" style={{ pointerEvents: "none" }}>
              <div className="w-8 flex-shrink-0 text-sm font-bold text-[var(--sage)]">00</div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--forest-mid)]">Blog</div>
                <div className="mt-1 text-sm font-semibold text-[var(--forest)]">No published articles yet</div>
                <div className="text-xs text-[var(--text-muted)]">Please check back soon</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 text-center sm:mt-10">
        <Link href="/blog" className="inline-flex items-center justify-center rounded-full border border-[rgba(26,60,30,0.35)] bg-transparent px-5 py-2.5 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[rgba(126,200,90,0.12)]">
          Explore All Articles ↗
        </Link>
      </div>
      </div>
    </section>
  );
}

// Helper function to get posts from different categories
function getPostsFromDifferentCategories(posts: any[], count: number) {
  // Group posts by category
  const categorizedPosts: { [key: string]: any[] } = {};

  posts.forEach(post => {
    const category = post.category || "Uncategorized";
    if (!categorizedPosts[category]) {
      categorizedPosts[category] = [];
    }
    categorizedPosts[category].push(post);
  });

  // Get one post from each category (preferring the most recent)
  const selectedPosts: any[] = [];
  const categories = Object.keys(categorizedPosts);

  // Shuffle categories for variety or sort by category name for consistency
  // For variety, shuffle: categories.sort(() => Math.random() - 0.5);
  categories.sort(); // Sort alphabetically for consistent results

  for (const category of categories) {
    if (selectedPosts.length >= count) break;

    // Get the most recent post from this category
    const categoryPosts = categorizedPosts[category];
    const mostRecent = categoryPosts.sort((a, b) => {
      return new Date(b.date || b.publishedAt || 0).getTime() - 
             new Date(a.date || a.publishedAt || 0).getTime();
    })[0];

    selectedPosts.push(mostRecent);
  }

  return selectedPosts;
}