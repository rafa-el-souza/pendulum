import { describe, expect, it } from "vitest";

import page from "../index.html?raw";
import picture from "../public/preview.png?inline";

// The card a link to the site shows where it is shared (docs/decisions.md,
// decision 109): the page's own title and description, and a picture of the
// piece. A card's reader follows no relative path and runs no script, so the
// page names the picture by its whole address, and says its size, which is
// read here from the file itself.

const SITE = "https://pendulum.rafasouza.dev.br/";

/** The content of the page's meta tag whose `attribute` is `name`; none where the page has no such tag. */
function meta(attribute: "name" | "property", name: string): string | null {
  const tag = new RegExp(
    `<meta\\s+${attribute}="${name}"\\s+content="([^"]*)"\\s*/>`,
  ).exec(page);
  return tag?.[1] ?? null;
}

/** The width and the height a PNG's header says, from the file as a data URL. */
function pngSize(dataUrl: string): { width: number; height: number } {
  const bytes = Uint8Array.from(atob(dataUrl.split(",")[1] ?? ""), (letter) =>
    letter.charCodeAt(0),
  );
  const view = new DataView(bytes.buffer);
  // eight bytes of signature, the first chunk's length and its name, IHDR
  expect(String.fromCharCode(...bytes.slice(12, 16))).toBe("IHDR");
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

describe("the card a link to the site shows", () => {
  it("has the page's own title and description", () => {
    expect(meta("property", "og:title")).toBe(
      /<title>([^<]*)<\/title>/.exec(page)?.[1],
    );
    expect(meta("property", "og:description")).toBe(
      meta("name", "description"),
    );
    expect(meta("property", "og:description")).not.toBeNull();
    expect(meta("property", "og:url")).toBe(SITE);
  });

  it("names its picture by its whole address, a PNG published with the site", () => {
    expect(meta("property", "og:image")).toBe(`${SITE}preview.png`);
    expect(picture.startsWith("data:image/png;base64,")).toBe(true);
  });

  it("says the picture's size as the file has it, wide enough for a large card", () => {
    const { width, height } = pngSize(picture);
    expect(meta("property", "og:image:width")).toBe(String(width));
    expect(meta("property", "og:image:height")).toBe(String(height));
    expect(width).toBe(2 * height);
    expect(width).toBeGreaterThanOrEqual(1200);
    expect(meta("name", "twitter:card")).toBe("summary_large_image");
  });

  it("describes the picture in words", () => {
    expect(meta("property", "og:image:alt")?.length).toBeGreaterThan(20);
  });
});
