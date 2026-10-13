import { describe, expect, it } from "vitest";
import { books } from "@data/books";
import { slugify, uniqueBookSlug } from "@/lib/slug";

describe("slugify", () => {
  it("removes accents and joins lowercase words with hyphens", () => {
    expect(slugify("Gabriel García Márquez")).toBe("gabriel-garcia-marquez");
  });

  it("spells out ampersands", () => {
    expect(slugify("Pride & Prejudice")).toBe("pride-and-prejudice");
  });

  it("drops special characters and trims hyphens", () => {
    expect(slugify("  ¿Where'd You Go, Bernadette?! ")).toBe(
      "where-d-you-go-bernadette",
    );
  });
});

describe("uniqueBookSlug", () => {
  const book = {
    title: "Dune",
    authors: ["Frank Herbert"],
    publishedDate: "1965-08-01",
  };

  it("uses the title when it is free", () => {
    expect(uniqueBookSlug(book, new Set())).toBe("dune");
  });

  it("adds the first author when the title is taken", () => {
    expect(uniqueBookSlug(book, new Set(["dune"]))).toBe("dune-frank-herbert");
  });

  it("adds the year when the title and author are taken", () => {
    const taken = new Set(["dune", "dune-frank-herbert"]);
    expect(uniqueBookSlug(book, taken)).toBe("dune-frank-herbert-1965");
  });

  it("falls back to a numeric suffix", () => {
    const taken = new Set([
      "dune",
      "dune-frank-herbert",
      "dune-frank-herbert-1965",
      "dune-frank-herbert-1965-2",
    ]);
    expect(uniqueBookSlug(book, taken)).toBe("dune-frank-herbert-1965-3");
  });

  it("skips to the year for a book without authors", () => {
    const anonymous = { ...book, authors: [] };
    expect(uniqueBookSlug(anonymous, new Set(["dune"]))).toBe("dune-1965");
  });
});

describe("mock catalog slugs", () => {
  it("are unique", () => {
    const slugs = books.map((b) => b.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
