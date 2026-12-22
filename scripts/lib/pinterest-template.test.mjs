import { describe, expect, it } from "vitest";
import { construiesteHtml, randeazaPin } from "./pinterest-template.mjs";

const pin = (fraza) =>
  construiesteHtml({
    titlu: "Titlu & titlu",
    fraza,
    imagine: "/x/original.webp",
  });

describe("șablonul Pinterest", () => {
  it("pune fraza primită o singură dată, în elementul ei", () => {
    const html = pin("Până unde ai merge?");
    expect(html.match(/Până unde ai merge\?/g)).toHaveLength(1);
    expect(html).toContain('<p class="fraza">Până unde ai merge?</p>');
    expect(pin("Altă frază.")).not.toContain("Până unde");
  });

  it("scapă caracterele HTML și ține cuvintele cu cratimă legate", () => {
    expect(pin("<b>")).toContain("&lt;b&gt;");
    expect(pin("Titlu & titlu")).toContain("Titlu &amp; titlu");
    expect(pin("să-l sun")).toContain('<span class="legat">să-l</span> sun');
  });

  it("refuză să scrie peste un Pin deja generat", async () => {
    await expect(
      randeazaPin({
        titlu: "a",
        fraza: "b",
        imagine: "/x/a-pin.jpg",
        tinta: "/x/b.jpg",
      }),
    ).rejects.toThrow("deja un Pin");
  });
});
