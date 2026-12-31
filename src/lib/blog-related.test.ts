import { describe, expect, it } from "vitest";
import { blogSeries } from "@/data/blog-series";
import { posts } from "@/data/posts";
import { relatedPosts, seriesFor } from "./blog-related";

const slugs = new Set(posts.map((p) => p.slug));

describe("legăturile dintre articolele de blog", () => {
  it("seriile conțin doar articole existente, fiecare într-o singură serie", () => {
    const all = blogSeries.flatMap((s) => s.slugs);
    expect(all.filter((s) => !slugs.has(s))).toEqual([]);
    expect(new Set(all).size).toBe(all.length);
  });

  it("un articol care poartă numele unei serii în titlu e trecut în ea", () => {
    const missing = blogSeries.flatMap(({ title, slugs: parts }) =>
      posts
        .filter((p) => p.title.includes(title) && !parts.includes(p.slug))
        .map((p) => p.slug),
    );
    expect(missing).toEqual([]);
  });

  it("`related` trimite doar spre articole existente", () => {
    const bad = posts.flatMap((p) =>
      (p.related ?? []).filter((s) => !slugs.has(s) || s === p.slug),
    );
    expect(bad).toEqual([]);
  });

  it("fiecare articol primește două recomandări, fără el însuși", () => {
    for (const post of posts) {
      const found = relatedPosts(post, posts);
      expect(found).toHaveLength(2);
      expect(found).not.toContain(post);
    }
  });

  it("primul și ultimul episod nu au vecin în afara seriei", () => {
    for (const { slugs: parts } of blogSeries) {
      expect(seriesFor(parts[0]!, posts)?.previous).toBeUndefined();
      expect(seriesFor(parts.at(-1)!, posts)?.next).toBeUndefined();
    }
  });
});
