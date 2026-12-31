import { Link } from "@/lib/router-compat";
import type { seriesFor } from "@/lib/blog-related";

type Props = { series: NonNullable<ReturnType<typeof seriesFor>> };

const SeriesNav = ({ series }: Props) => {
  const { title, parts, index, previous, next } = series;
  return (
    <nav
      aria-label={`Seria ${title}`}
      className="mt-12 border-y border-foreground/10 py-8"
    >
      <p className="eyebrow mb-4">
        Seria „{title}” · {index + 1} din {parts.length}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {previous && (
          <Link to={`/blog/${previous.slug}`} className="group">
            <span className="block text-sm text-muted-foreground">
              ← Anterior
            </span>
            <span className="font-serif text-lg leading-snug group-hover:text-primary transition-colors">
              {previous.title}
            </span>
          </Link>
        )}
        {next && (
          <Link
            to={`/blog/${next.slug}`}
            className="group sm:col-start-2 sm:text-right"
          >
            <span className="block text-sm text-muted-foreground">
              Următor →
            </span>
            <span className="font-serif text-lg leading-snug group-hover:text-primary transition-colors">
              {next.title}
            </span>
          </Link>
        )}
      </div>
      <details className="mt-6">
        <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
          Toată seria
        </summary>
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          {parts.map((p, i) => (
            <li key={p.slug}>
              {i === index ? (
                <span aria-current="page" className="font-medium">
                  {p.title}
                </span>
              ) : (
                <Link to={`/blog/${p.slug}`} className="link-underline">
                  {p.title}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
};

export default SeriesNav;
