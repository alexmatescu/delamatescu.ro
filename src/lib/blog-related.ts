import { blogSeries } from "@/data/blog-series";
import type { Post } from "@/data/posts";

/** Poziția articolului într-o serie, dacă face parte din una. */
export function seriesFor(slug: string, posts: Post[]) {
  const series = blogSeries.find((s) => s.slugs.includes(slug));
  if (!series) return null;
  const parts = series.slugs.flatMap((s) => posts.filter((p) => p.slug === s));
  const index = parts.findIndex((p) => p.slug === slug);
  return {
    title: series.title,
    parts,
    index,
    previous: parts[index - 1],
    next: parts[index + 1],
  };
}

type Vector = Map<string, number>;

// Cuvinte fără încărcătură de subiect (fără diacritice, ca textul normalizat).
const STOPWORDS = new Set(
  (
    "acea aceasta aceea acel acela acest acesta aceste acestea acolo acum adica " +
    "aici altceva altfel asa asta astazi astfel atunci avea avem aveti caci cand " +
    "care caruia catre ceea ceva chiar cine cineva cumva daca dar deci deja " +
    "despre dintr dintre doar dupa este eram erau exista face facem fara fie " +
    "fiecare fiind fost iar inca incat intr intre lucru lucruri mai mult multe " +
    "nimeni nimic noastra nostru nu numai oare oricare orice pana parca pentru " +
    "peste poate poti prea prin putem sau sunt suntem suntu tocmai toate tot " +
    "totul totusi trebuie unde unei unele unor unui vrea vrem"
  ).split(" "),
);

function terms(text: string): string[] {
  return (
    text
      .replace(/<[^>]+>/g, " ")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .match(/[a-z]{4,}/g) ?? []
  )
    .filter((w) => !STOPWORDS.has(w))
    .map((w) => w.slice(0, 6)); // reduce flexiunile românești la o rădăcină
}

const cache = new WeakMap<Post[], Map<string, Vector>>();

function vectors(posts: Post[]) {
  const cached = cache.get(posts);
  if (cached) return cached;

  const counts = posts.map((p) => {
    const body = p.html ?? p.content?.join(" ") ?? "";
    // Titlul și rezumatul cântăresc mai mult decât corpul.
    const head = `${p.title} ${p.subtitle} ${p.excerpt} `.repeat(3);
    const tf: Vector = new Map();
    for (const t of terms(head + body)) tf.set(t, (tf.get(t) ?? 0) + 1);
    return tf;
  });
  const df: Vector = new Map();
  for (const tf of counts)
    for (const t of tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);

  const result = new Map(
    posts.map((p, i) => {
      const v: Vector = new Map();
      for (const [t, n] of counts[i]!) {
        // Cuvintele prezente în peste un sfert din articole nu spun subiectul.
        if (df.get(t)! > posts.length / 4) continue;
        v.set(t, (1 + Math.log(n)) * Math.log(posts.length / df.get(t)!));
      }
      const norm = Math.hypot(...v.values()) || 1;
      for (const [t, w] of v) v.set(t, w / norm);
      return [p.slug, v] as const;
    }),
  );
  cache.set(posts, result);
  return result;
}

const hubCache = new WeakMap<Map<string, Vector>, Map<string, number>>();

/** Cât seamănă fiecare articol, în medie, cu toate celelalte. */
function hubness(all: Map<string, Vector>) {
  let result = hubCache.get(all);
  if (!result) {
    result = new Map(
      [...all].map(([slug, v]) => {
        let sum = 0;
        for (const other of all.values()) sum += similarity(v, other);
        return [slug, sum / all.size] as const;
      }),
    );
    hubCache.set(all, result);
  }
  return result;
}

function similarity(a: Vector, b: Vector) {
  let sum = 0;
  for (const [t, w] of a) sum += w * (b.get(t) ?? 0);
  return sum;
}

/** Textele vechi de pe Blogger și cele de acum se recomandă separat. */
const era = (p: Post) => p.date >= "2025-07-01";

/**
 * Recomandările din „Continuă lectura”: întâi cele alese manual (`related`),
 * apoi cele mai apropiate ca subiect. Episoadele aceleiași serii sunt excluse,
 * pentru că au deja navigarea lor.
 */
export function relatedPosts(post: Post, posts: Post[], limit = 2): Post[] {
  const manual = (post.related ?? []).flatMap((s) =>
    posts.filter((p) => p.slug === s),
  );
  const series = blogSeries.find((s) => s.slugs.includes(post.slug));
  const all = vectors(posts);
  const own = all.get(post.slug)!;
  const hub = hubness(all);
  const bySubject = posts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        !manual.includes(p) &&
        !series?.slugs.includes(p.slug) &&
        era(p) === era(post),
    )
    // Împărțirea la media candidatului ține în frâu textele lungi, generale,
    // care altfel ar fi recomandate aproape peste tot.
    .map((p) => ({
      p,
      score: similarity(own, all.get(p.slug)!) / hub.get(p.slug)!,
    }))
    .sort((a, b) => b.score - a.score || a.p.slug.localeCompare(b.p.slug))
    .map((x) => x.p);
  return [...manual, ...bySubject].slice(0, limit);
}
