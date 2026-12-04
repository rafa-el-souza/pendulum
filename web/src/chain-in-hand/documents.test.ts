import { describe, expect, it } from "vitest";

import architecture from "../../../docs/architecture.md?raw";
import manual from "../../../docs/manual.md?raw";
import performance from "../../../docs/performance.md?raw";
import sharing from "../../../docs/sharing.md?raw";
import readme from "../../../README.md?raw";
import { readMusic } from "../core/routes.ts";
import { SWITCHES } from "./address.ts";
import { readChoreography, writeChoreography } from "./forces/choreography.ts";
import { MODES } from "./music.ts";
import { PARAMETERS } from "./parameters.ts";

// The addresses the documents publish (docs/decisions.md, decision 107): the
// links of the README and of the pages of docs/ to a view of the piece, and
// what they say the address takes. Each is read here as the piece reads it,
// so that a key renamed, or a value taken away, fails until the documents say
// what the address now takes.

const SITE = "https://pendulum.rafasouza.dev.br/";
const TEXTS = {
  "README.md": readme,
  "docs/manual.md": manual,
  "docs/sharing.md": sharing,
  "docs/architecture.md": architecture,
  "docs/performance.md": performance,
} as const;
type Document = keyof typeof TEXTS;
const DOCUMENTS: readonly Document[] = [
  "README.md",
  "docs/manual.md",
  "docs/sharing.md",
  "docs/architecture.md",
  "docs/performance.md",
];

/**
 * What the address alone can ask (the manual, "Asked of the address alone"),
 * and the camera: taken here by their names, as each is read by a module of
 * its own, with bounds of its own.
 */
const BY_NAME = [
  "zoom",
  "at",
  "trails",
  "keep",
  "stretch",
  "fps",
  "perf",
  "perfwarm",
  "perfspan",
  "perflabel",
  "wait",
  "count",
];

/** What the piece would not take of an address's search: a sentence for each key it does not know and each value its control does not have. */
function problems(search: string): string[] {
  const found: string[] = [];
  const dance = new URLSearchParams();
  for (const [key, value] of new URLSearchParams(search)) {
    const parameter = PARAMETERS.find(({ id }) => id === key);
    if (parameter !== undefined) {
      const read =
        parameter.written === undefined
          ? Number(value)
          : parameter.written.read(value);
      if (value === "" || !parameter.values.includes(read)) {
        found.push(`${key}=${value}: not a value of "${parameter.label}"`);
      }
    } else if (SWITCHES.some(({ id }) => id === key)) {
      if (value !== "0" && value !== "1") {
        found.push(`${key}=${value}: a switch takes 0 or 1`);
      }
    } else if (key === "music") {
      const modes = MODES.map(({ id }) => id);
      if (readMusic(modes, `?music=${value}`).mode !== value) {
        found.push(`music=${value}: not a mode of the music`);
      }
    } else if (key === "strength") {
      if (String(readMusic([], `?strength=${value}`).strength) !== value) {
        found.push(`strength=${value}: not a strength of the music`);
      }
    } else if (!BY_NAME.includes(key)) {
      dance.append(key, value);
    }
  }
  // what is left is the dance's, if the dance reads it and writes it back
  const written = new URLSearchParams(
    writeChoreography("", readChoreography(`?${dance.toString()}`)),
  );
  for (const [key, value] of dance) {
    if (written.get(key) !== value) {
      found.push(`${key}=${value}: no control, switch or layer takes it`);
    }
  }
  return found;
}

/** The searches of the links to the site in a document, as a browser would send them. */
function links(document: Document): string[] {
  const escaped = SITE.replaceAll(".", "\\.");
  return [
    ...TEXTS[document].matchAll(
      new RegExp(`${escaped}(\\?[^\\s<>"')\`]*)`, "g"),
    ),
  ]
    .map((match) => (match[1] ?? "").replaceAll("&amp;", "&"))
    .map((search) => search.split("#")[0] ?? "");
}

/** The pieces of an address a document writes as code, as "n=8" or "?count=0", but those it leaves without a value, as "keep=". */
function written(document: Document): string[] {
  return [...TEXTS[document].matchAll(/`\??([a-z]+=[^`\s]+)`/g)].map(
    (match) => match[1] ?? "",
  );
}

describe("the check itself", () => {
  it("takes what the piece takes", () => {
    expect(problems("?twins=0&tension=1&n=3&trail=10")).toEqual([]);
    expect(problems("?palette=black-body&scale=soap-film&light=0")).toEqual([]);
    expect(problems("?music=speaker&strength=4&zoom=8&at=0.1,-0.8")).toEqual(
      [],
    );
    expect(problems("?figure=swing-circle&showhand=1")).toEqual([]);
  });

  it("names a key the piece does not know, and a value a control does not have", () => {
    expect(problems("?masses=8")).toHaveLength(1);
    expect(problems("?n=5")).toHaveLength(1);
    expect(problems("?palette=no-such-palette")).toHaveLength(1);
    expect(problems("?tension=yes")).toHaveLength(1);
    expect(problems("?music=waltz")).toHaveLength(1);
    expect(problems("?strength=9")).toHaveLength(1);
    expect(problems("?figure=no-such-figure")).toHaveLength(1);
  });
});

describe.each(DOCUMENTS)("%s", (document) => {
  it("links only to addresses the piece takes", () => {
    const wrong = links(document).flatMap((search) =>
      problems(search).map((problem) => `${search}: ${problem}`),
    );
    expect(wrong).toEqual([]);
  });

  it("writes only pieces of an address the piece takes", () => {
    const wrong = written(document).flatMap((piece) =>
      problems(`?${piece}`).map((problem) => `${piece}: ${problem}`),
    );
    expect(wrong).toEqual([]);
  });
});

describe("the page on sharing", () => {
  it("links to views of the piece", () => {
    expect(links("docs/sharing.md").length).toBeGreaterThan(3);
  });
});

describe("the manual", () => {
  it("says what every control and switch writes in the address", () => {
    const missing = [...PARAMETERS, ...SWITCHES]
      .map(({ id }) => id)
      .filter((id) => !manual.includes(`\`${id}=`));
    expect(missing).toEqual([]);
  });
});
