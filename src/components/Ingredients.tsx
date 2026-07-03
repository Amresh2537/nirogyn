import Link from "next/link";
import { getPublishedIngredients } from "@/lib/ingredients";

export default async function Ingredients() {
  const ingredients = (await getPublishedIngredients()).slice(0, 6);

  return (
    <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-16 lg:py-20" id="ingredients">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--forest)] sm:text-4xl">Learn about Super Ingredients</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-muted)] sm:text-base">
              Learn about key ingredients, their benefits, dosage, sources and side effects.
            </p>
          </div>
          <Link href="/ingredients" className="inline-flex h-fit items-center rounded-full border border-[rgba(26,60,30,0.35)] px-5 py-2.5 text-sm font-semibold text-[var(--forest)] transition-colors hover:bg-[rgba(126,200,90,0.12)]">
            Explore All Ingredients →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ingredients.length > 0 ? (
            ingredients.map((ingredient) => (
              <Link
                href={`/ingredients/${ingredient.slug}`}
                className="group overflow-hidden rounded-2xl border border-[rgba(26,60,30,0.12)] bg-white shadow-[0_10px_30px_rgba(26,60,30,0.07)] transition-transform duration-200 hover:-translate-y-1"
                key={ingredient.id}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    ingredient.featuredImage ||
                    `/images/ingredients/${ingredient.slug}.jpeg`
                  }
                  alt={ingredient.featuredImageAlt || ingredient.title}
                  className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="p-4 sm:p-5">
                  <h3 className="text-lg font-bold text-[var(--forest)]">{ingredient.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{ingredient.excerpt}</p>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-sm text-[var(--text-muted)] sm:text-base">Ingredient guides coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
