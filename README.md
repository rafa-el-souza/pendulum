# Pendulum

[![CI](https://img.shields.io/github/actions/workflow/status/rafa-el-souza/pendulum/ci.yml?branch=main&label=CI)](https://github.com/rafa-el-souza/pendulum/actions/workflows/ci.yml?query=branch%3Amain)
[![Site](https://img.shields.io/website?url=https%3A%2F%2Fpendulum.rafasouza.dev.br%2F&label=site&up_message=live&down_message=down)](https://pendulum.rafasouza.dev.br/)
[![Licence: MIT](https://img.shields.io/github/license/rafa-el-souza/pendulum?label=licence)](LICENSE)
[![arXiv:1910.12610](https://img.shields.io/badge/arXiv-1910.12610-b31b1b)](https://arxiv.org/abs/1910.12610v2)
[![Tested in Chromium, Firefox and WebKit](https://img.shields.io/badge/browsers-Chromium%20%C2%B7%20Firefox%20%C2%B7%20WebKit-blue)](web/e2e/)

<a href="https://pendulum.rafasouza.dev.br/"><img src="docs/media/swing.webp" width="800" alt="A chain of four masses, drawn as light on a dark ground, let go from one side, swings out and back in slow motion, at first a tenth of real time, then faster, smoothly, up to real time, while the twins born with it fan out in pink, gold and blue and fade. The top left corner says how fast time runs."></a>

> A chain pendulum to grab and throw in the browser, with thousands of twins
> that show chaos, built on one physics paper that was first checked equation
> by equation.

**Try it:** [pendulum.rafasouza.dev.br](https://pendulum.rafasouza.dev.br/),
live — grab the chain anywhere, throw it, and watch the twins it leaves fan
out in colour. The controls wait behind one small button in a corner; the
[manual](docs/manual.md) says what each one does.

**Share it:** every view is an address. The address in the browser's bar
follows each control, `S` saves the moment the chain is in, and `H` and `O`
hand the link over, through the device's sheet for sharing or as a QR code;
no server keeps any of it. [Sharing a view](docs/sharing.md) says what a link
carries and has [views to try](docs/sharing.md#views-to-try).

*Português:* Pendulum é um pêndulo de várias massas, uma corrente para agarrar
e arremessar no navegador: solta, ela deixa milhares de gêmeos, nascidos a um
fio de distância, que se abrem em leque e mostram o caos. Tudo parte de um
artigo de física, conferido equação por equação antes de qualquer coisa chegar
à tela.

<table>
  <tr>
    <td width="33%" valign="top"><a href="https://pendulum.rafasouza.dev.br/?twins=4096"><img src="docs/media/fan.webp" alt="A double pendulum's 4 096 twins, six seconds after the start, fanning out in pink, gold and blue over the paths of their tips."></a><br>4 096 twins, born a hair apart, part in colour.</td>
    <td width="33%" valign="top"><a href="https://pendulum.rafasouza.dev.br/?twins=0&amp;trail=10"><img src="docs/media/trails.webp" alt="A double pendulum alone, with the path of its tip over the last seconds drawn as fine white loops."></a><br>The tip's path, kept ten seconds.</td>
    <td width="33%" valign="top"><a href="https://pendulum.rafasouza.dev.br/?twins=0&amp;tension=1&amp;n=3&amp;trail=10"><img src="docs/media/tension.webp" alt="A chain of three masses, each rod coloured by its tension from blue to orange, over its tip's path in the same colours."></a><br>Each rod in the colour of its tension.</td>
  </tr>
</table>

Each picture opens the site at the address it was taken from; the
animation opens the site as it starts.

## What it does

Pendulum is a set of interactive browser pieces built on one paper. The first
piece, called Pendulum for now, opens at the site's root while it is the only
one: a chain drawn as light, to grab anywhere and throw. Its controls come in
six groups, and each heading below opens that group in the
[manual](docs/manual.md), which has every control, its values and its keys.

- **[Time and the start](docs/manual.md#time-and-the-start).** Time runs from
  a tenth of real time to four times it, and backwards until the twins' fan
  closes, as far as chaos allows. The chain starts raised to one side, or at
  rest in one of the paper's four lowest normal modes, and any moment of it
  can be saved in the address and opened again as it was.
- **[The chain](docs/manual.md#the-chain).** From 1 mass to 512 while it
  moves, under a gravity from none to Jupiter's pointing any way round, in a
  hand from a rubber band to a firm grip. Each rod can be painted by its
  tension, and the pivot can shake until the chain stands on its head, as
  Kapitza's pendulum does.
- **[The twins](docs/manual.md#the-twins).** Let go, the chain leaves up to
  4 096 copies of itself, born from a nanometre apart, which the device's
  cores carry side by side. They fan out in one of thirty-six palettes, and
  can fade into a plume, stay as a cloud, or be held or leashed near the
  chain, where they show how fast their differences grow.
- **[The trails](docs/manual.md#the-trails).** The chain and its twins leave
  light that fades like a long exposure, in four layers: lines along the
  paths and a strobe's stamps, of the chain and of the twins. The recent
  trails are kept as curves, and stay as fine sixty-four times nearer.
- **[Music](docs/manual.md#music).** The piece listens through the
  microphone, to a file, to a browser tab or to a beat of its own, and the
  sound stays on the device. The music lights the chain and its trails, or
  moves it: as a speaker's cone, as a hand that dances its tip, as a gravity
  that leans on every kick.
- **[The screen](docs/manual.md#the-screen).** A view up to sixty-four times
  nearer, by the wheel, a pinch or the keys, eleven dark grounds, and an
  address that carries every value and switch, to share as a link or a QR
  code.

Every piece is meant to run fullscreen in the major browsers.

## The paper, checked

The paper is Boran Yeşilyurt's *Equations of Motion Formulation of a Pendulum
Containing N-point Masses*
([arXiv:1910.12610v2](https://arxiv.org/abs/1910.12610v2)). It covers a
planar pendulum of n point masses, gives one formula for any n, and shows the
hanging rope it becomes as n grows.

Before any of it reached a screen, every display equation was compared with a
derivation of its own. Of 92, 73 are right as printed, 14 carry a misprint
and 5 hold under a stated reading. What matters most of what was found:

- **The general formula is right.** It equals the Euler-Lagrange equations
  for one to four masses, and vanishes to fifty digits at the accelerations
  that Newton's law with rod tensions gives, up to 256 masses.
- **The second derivation's formula is misprinted.** Its fourth term has one
  angular velocity too many, which leaves it with the wrong dimensions; as
  printed, the paper's two derivations do not agree for two masses or more.
- **The rope's frequencies, which the paper stops short of.** It remarks
  that Bessel's equation appears. Carried through, the frequencies are half
  the zeros of the Bessel function J0 times the square root of g/L, and a
  chain of N equal masses approaches the rope mode by mode: each low mode is
  slower than the rope's by one part in 4N.

The check ran by three routes that share nothing, the last written without
sight of the paper, and every claim ended as a test, so the test files are
the errata. The registry of equations, the tests and how to repeat them are
in [`physics/`](physics/README.md).

## What was measured

| What | Measured | Where |
|---|---|---|
| The paper's display equations | 92 checked: 73 right as printed, 14 misprints, 5 under a stated reading | [`physics/equations.yaml`](physics/equations.yaml) |
| The browser's physics against the oracle | accelerations and rod tensions within 1e-12 of the oracle's answers | [`chain.test.ts`](web/src/physics/chain.test.ts) |
| A double pendulum's energy, dropped from the horizontal | kept within 1e-8 a minute, at 960 steps a second | [decision 5](docs/decisions.md#5-the-physics-in-the-browser-rod-tensions-on-the-cpu-rk4-stepped-by-the-tension) |
| One evaluation of the chain | about 37 ns a mass, in proportion up to 100&nbsp;000 masses | [decision 5](docs/decisions.md#5-the-physics-in-the-browser-rod-tensions-on-the-cpu-rk4-stepped-by-the-tension) |
| The main line's time a frame, with 4&nbsp;096 twins | from 6.0 to 1.7 ms, once the workers join the twins' trails into curves | [decision 97](docs/decisions.md#97-the-twins-trails-are-joined-into-curves-where-the-twins-move) |
| Full garbage collections in 41&nbsp;s, with 4&nbsp;096 twins | from 81 to 3, and late frames from 10 to none, once the workers fill their buffers again | [decision 103](docs/decisions.md#103-a-reports-buffers-go-back-to-its-worker-to-be-filled-again) |
| The trails drawn anew in another view | within 0.01% of the light of the image kept frame by frame | [decision 68](docs/decisions.md#68-trails-kept-as-curves-behind-the-address) |
| The tests CI runs | 402 of the oracle, 1&nbsp;018 of the app's units, and 270 in three browser engines | [`ci.yml`](.github/workflows/ci.yml) |

The frame's times are from a desktop with a graphics card, the energy and the
evaluation from two cores of a 2020 laptop processor; each decision says how
its number was taken. The tests are counted as of December 2026.
[Performance, measured](docs/performance.md) has what held the frames back,
what each change gave, and how to record a frame's time on any device.

## A tour of the code: one frame

Follow one frame of the piece, from the hand to the light. Each stop starts
at a file whose opening comment says what it does and why.

1. **The hand moves.**
   [`web/src/chain-in-hand/main.ts`](web/src/chain-in-hand/main.ts) takes the
   pointer, the wheel and the keys. What a visitor asks by the row of
   controls becomes an event in
   [`settings.ts`](web/src/chain-in-hand/settings.ts), and every control is
   declared once, in a registry
   ([`core/parameters.ts`](web/src/core/parameters.ts)) that feeds the
   control on screen, its keys and the address.
2. **The chain steps.**
   [`motion.ts`](web/src/chain-in-hand/motion.ts) advances the frame's time
   in pieces. [`physics/step.ts`](web/src/physics/step.ts) is classical RK4
   on the angles, in substeps taken from the chain's fastest vibration, which
   the rod tensions give; [`physics/chain.ts`](web/src/physics/chain.ts)
   finds the accelerations and the tensions in one pass along the chain, and
   [its tests](web/src/physics/chain.test.ts) hold it to the oracle's
   answers.
3. **The twins step elsewhere.**
   [`twins.ts`](web/src/chain-in-hand/twins.ts) deals the fan out to workers
   on the device's cores
   ([`core/twin-workers.ts`](web/src/core/twin-workers.ts),
   [`core/twin-share.ts`](web/src/core/twin-share.ts)). The chain is computed
   a frame ahead, so that each frame is shown once the twins of the same
   instant are back, and a report's buffers are handed over, not copied.
4. **The motion becomes trails.**
   [`core/trails.ts`](web/src/core/trails.ts) keeps light off the canvas,
   fades it every frame and adds it through a curve that saturates softly
   where trails cross. [`core/curves.ts`](web/src/core/curves.ts) and
   [`core/sharp.ts`](web/src/core/sharp.ts) keep the recent trails as cubic
   curves, drawn anew in every view.
5. **The frame is drawn.**
   [`drawing.ts`](web/src/chain-in-hand/drawing.ts) draws the chain, its
   twins and the trails' four layers with WebGL2, called directly, in the
   colours of [`core/palettes.ts`](web/src/core/palettes.ts).
6. **The address keeps it.**
   [`address.ts`](web/src/chain-in-hand/address.ts) writes the values that
   differ from how the piece opens, readable, and
   [`core/moment.ts`](web/src/core/moment.ts) a saved moment, every rod's
   angle and rate, after the `#`, which never reaches a server.

Beside the frame: what the piece hears in music is
[`audio/signals.ts`](web/src/audio/signals.ts) and the beat clock
[`audio/beat.ts`](web/src/audio/beat.ts), the music's forces on the chain
are [`forces.ts`](web/src/chain-in-hand/forces.ts), and
[`core/perf.ts`](web/src/core/perf.ts) records where a frame's time goes
when the address asks.

The ids in those files are entries elsewhere: `decision 51` in
[`docs/decisions.md`](docs/decisions.md), and `EQ-38`, `TX-3` and `PH-4` in
the registry of the paper's equations,
[`physics/equations.yaml`](physics/equations.yaml).
[How the piece is made](docs/architecture.md) goes one level further: where
the code runs, a frame in order, and what every module holds.

## How it is built

TypeScript, with no framework · WebGL2 called directly, without a graphics
library · Web Workers for the twins and Web Audio for the music · one
dependency in the browser, a QR encoder · Vite, Vitest and Playwright in
Chromium, Firefox and WebKit · for the check of the paper, Python with SymPy,
NumPy, SciPy and mpmath under uv, never shipped · GitHub Pages.

**Decisions.** Each decision that shapes Pendulum is an entry in
[`docs/decisions.md`](docs/decisions.md), with its reason and the evidence
behind it: more than a hundred so far. Where an answer can be checked, the test comes first:
the physics against the oracle's answers, the registry of parameters, the
address. Where the question is how something looks or feels, the options are
built and looked at, or measured side by side, before one is chosen. A
changed decision is a new entry that names the one it replaces.

**Sessions.** Pendulum is built in Claude Code sessions, following
[`CLAUDE.md`](CLAUDE.md). Each slice of work is one pull request, merged once
CI is green. CI runs the oracle's lint and tests, the web app's checks with
every page in three browser engines, and a secret scan of every commit. On
`main`, once all of them pass, it publishes the tested build to GitHub Pages.

## Where things live

| Path | What it holds |
|---|---|
| [`physics/`](physics/README.md) | the check of the paper: the registry, the oracle, the oracle's answers that the browser's physics is tested against, and how to rebuild a local copy of the paper |
| [`web/`](web/) | the browser app: the registry of pieces, one page per piece, the first piece in `src/chain-in-hand/`, the shared core in `src/core/`, the physics in `src/physics/`, the music's hearing in `src/audio/`, unit tests beside the code and browser tests in `e2e/`, and in `scripts/` the script that draws the site's icon, a frame of the first piece, with its physics, and the one that takes the pictures |
| [`docs/manual.md`](docs/manual.md) | how to use the first piece: every control, its values and its keys, and what the address is made of |
| [`docs/sharing.md`](docs/sharing.md) | how to share a view of the piece, what a link carries, and views to try |
| [`docs/architecture.md`](docs/architecture.md) | how the piece is made: where its code runs, one frame in order, and what every module holds |
| [`docs/performance.md`](docs/performance.md) | what a frame has to fit, how to measure it on a device, and what each change to speed it up gave |
| [`docs/decisions.md`](docs/decisions.md) | the decisions, indexed by theme, with their reasons and evidence, and the open questions |
| `docs/media/` | the README's pictures and the manual's, taken from the site by `web/scripts/readme-media.ts` |
| `.github/` | CI, the pull request template and the monthly dependency updates |
| `.githooks/` | the pre-commit secret scan |
| [`CLAUDE.md`](CLAUDE.md) | the rules the sessions that build Pendulum follow |

## Running the checks

Needs [uv](https://docs.astral.sh/uv/) and [Node](https://nodejs.org/) 26;
the pre-commit hook also needs
[gitleaks](https://github.com/gitleaks/gitleaks).

```sh
git config core.hooksPath .githooks   # once per clone: secret scan before each commit

cd physics/oracle
uv sync
uv run pytest                         # every equation of the paper, about half a minute
uv run ruff check
uv run ruff format --check

cd ../../web
npm ci
npm run typecheck
npm run lint
npm run format:check
npm test                              # unit tests
npm run e2e                           # every page in the three engines
npm run dev                           # the app, at http://127.0.0.1:5173/
```

`npm run e2e` needs Playwright's browsers; `npm run e2e:browsers` installs
them with their system packages on Ubuntu. CI runs the browser tests in
Playwright's own image of the same version, which has them.

`npm run media` takes the pictures at the top of this README again, from the
published site, into `docs/media/`; `npm run media -- fan` takes one.
`npm run media -- rows` takes the manual's photographs of the controls, and
`npm run media -- preview` the picture a link to the site shows, into
`web/public/`.

## Privacy

The site counts its visits with
[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/),
which keeps no cookie: how many came, from where, on which device and
browser, and how soon the page answered a touch. What the piece hears stays
on the device. Adding `?count=0` to the address stops counting a device, and
`?count=1` counts it again; that switch is the only thing the site keeps on a
device (decision 84 in [`docs/decisions.md`](docs/decisions.md)).

## Licence

MIT; see [LICENSE](LICENSE). The paper is not part of the repository:
[`physics/README.md`](physics/README.md) says why, and how to rebuild a local
copy.

Several palettes are adapted from the colour maps and palettes of others:
Fabio Crameri's Scientific colour maps (MIT), cmocean by Kristen Thyng and
others (MIT), Peter Kovesi's CET colour maps (CC BY 4.0), NatParksPalettes by
Kevin S. Blake (MIT; from a photograph by Grant Ordelheide), MetBrewer by
Blake R. Mills (CC0), the traditional Japanese colours of nipponcolors.com
through xiaohk/nippon-colors (MIT), and Werner's Nomenclature of Colours
through meodai/color-name-lists (MIT). The rest are computed from spectra:
NIST's atomic lines, Planck's law, the CIE 1931 observer. Each palette's
source is written beside it in
[`web/src/core/palettes.ts`](web/src/core/palettes.ts).