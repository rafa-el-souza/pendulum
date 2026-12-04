# How the piece is made

How the first piece, [Pendulum](https://pendulum.rafasouza.dev.br/), is put
together: where its code runs, what one frame does in order, and what each
module holds. The README's
[tour of the code](../README.md#a-tour-of-the-code-one-frame) follows a frame
in six stops; this page goes one level further. Every module opens with a
comment that says what it does and why, with the numbers of the
[decisions](decisions.md) behind it, so the code is the next level after this
one.

- [The piece in one picture](#the-piece-in-one-picture)
- [Where the code runs](#where-the-code-runs)
- [One frame, in order](#one-frame-in-order)
- [The chain's motion](#the-chains-motion)
- [The twins](#the-twins)
- [The trails](#the-trails)
- [The drawing and the view](#the-drawing-and-the-view)
- [The controls, the settings and the address](#the-controls-the-settings-and-the-address)
- [The music](#the-music)
- [The site and its build](#the-site-and-its-build)
- [How it is tested](#how-it-is-tested)
- [Every module](#every-module)

## The piece in one picture

```mermaid
flowchart TB
  bar(["the address bar"])

  subgraph page["The page's main line"]
    input["the hand, the wheel, the keys, the row<br/>main.ts · row.ts"]
    settings["events and settings<br/>settings.ts · address.ts"]
    music["what the music says<br/>audio/signals.ts · core/routes.ts"]
    motion["the chain's motion<br/>motion.ts · physics/"]
    twins["the twins' frame<br/>twins.ts · core/twin-workers.ts"]
    drawing["the drawing and the trails<br/>drawing.ts · core/trails.ts · core/sharp.ts"]
  end

  subgraph workers["Workers, one for each core but one"]
    share["a share of the twins<br/>core/twin-share.ts"]
  end

  subgraph audio["The browser's audio line"]
    beat["the beat clock<br/>audio/beat.ts"]
  end

  card(["the graphics card, by WebGL2"])

  input --> settings
  settings <--> bar
  settings --> motion
  beat -- "tempo, beat and bar" --> music
  music -- "forces" --> motion
  music -- "light" --> drawing
  motion -- "a record of the frame" --> drawing
  motion -- "the frame to follow" --> twins
  twins -- "a command a frame" --> share
  share -- "a report: places, tips, curves" --> twins
  twins --> drawing
  drawing --> card
```

The chain is one pendulum, stepped on the page's main line. Its twins, up to
4 096 whole chains, are stepped in workers. Both leave trails, which are light
kept on the graphics card. Everything a visitor sets is an event, and the
address in the browser's bar is written from the settings the events leave.

## Where the code runs

| Where | What runs there | Why there |
|---|---|---|
| The page's main line | the gestures and the controls, the chain's physics, what the music says, and every call that draws | the chain answers the hand within the frame, so it stays beside the drawing |
| Workers, one for each of the device's cores but one, from one to seven | the twins: each worker keeps a share of them and advances it by a command a frame | the twins are the piece's bulk, and each is independent of the others ([decision 51](decisions.md#51-the-twins-move-in-workers-and-the-chain-is-computed-a-frame-ahead)) |
| The browser's audio line | the beat clock, which hears every sample of the music at an even pace | the page's frames come unevenly, and a tempo cannot be kept from them ([decision 78](decisions.md#78-the-piece-keeps-the-musics-beat)) |
| The graphics card | the chain, the twins and the trails, as light added to a dark ground | drawn with WebGL2 called directly, without a library ([decision 6](decisions.md#6-drawing-webgl2-only-called-directly-without-a-library)) |

The physics is on the CPU in double precision, in all three places that step
a chain: the page, the workers and the tests run the same functions
([decision 5](decisions.md#5-the-physics-in-the-browser-rod-tensions-on-the-cpu-rk4-stepped-by-the-tension)).
Where no worker can run, or one fails, the twins go back to the main line as
one share, run at once.

## One frame, in order

The frame is the function `frame` at the end of
[`main.ts`](../web/src/chain-in-hand/main.ts). The names in the second column
are the stages the recorder times
([Performance, measured](performance.md#the-recorder)).

| Step | Stage | What happens |
|---|---|---|
| 1 | | The gap since the last frame is read: the screen's rhythm, and whether the frames come late, which sets the time the twins' workers may take. A finger that has waited long enough grabs the chain. |
| 2 | `music` | What the piece hears is taken once, and turned into what it adds to the light this frame; its forces go to the motion with the next step of the chain. |
| 3 | `chain` | With no twins, or with the hand on the chain, the chain steps now. With twins, this frame was already computed at the end of the last one, and is taken as it is. |
| 4 | `take` | The reports the workers sent back since the last frame are taken: the twins' places for this instant, and their trails. |
| 5 | `draw` | The frame is drawn: the trails are carried or drawn anew if the view changed (`draw.see`), the twins are laid out (`draw.fan`), the frame's motion goes into the trails (`draw.trails`), and the card is told what to draw (`draw.gl`). |
| 6 | `bear` | Twins are born, of the chain as it was just drawn. |
| 7 | `show` | The row shows what the frame changed: how many twins move, the music's levels. |
| 8 | `chain`, `send` | While there are twins, the next frame of the chain is computed now, and a command with it goes to every worker. |

Steps 3 and 8 are the one rule that the workers impose. A worker's answer
comes back only after the frame that asked for it. So, while there are twins,
the chain is computed a frame ahead, and each frame draws the chain and the
twins of the same instant. Drawing the twins a frame behind would show the
closed fan as a coloured copy trailing the chain. The cost is that a key acts
a frame later while there are twins; the hand holds the chain only when there
are none, so the chain in the hand is never late.

## The chain's motion

[`physics/chain.ts`](../web/src/physics/chain.ts) is the paper's pendulum by
the rod-tension route (`PH-4` in
[`physics/equations.yaml`](../physics/equations.yaml)): from the angles and
their rates to the angular accelerations and the tension of every rod, in one
pass along the chain, in time proportional to the number of masses. Its tests
hold it to the oracle's answers within 1e-12.

[`physics/step.ts`](../web/src/physics/step.ts) is classical RK4 on the
angles. The substep is taken from the chain's fastest vibration, which the
tensions give at no extra cost: a thrown chain cracks like a whip, and a fixed
step small enough for the crack would be wasted on the calm.
[`physics/drive.ts`](../web/src/physics/drive.ts) is what is not in the paper:
a gravity that points anywhere, a pivot that shakes, a hand that pulls the
mass it holds, and the music's forces, as one record of plain numbers that the
chain and its twins both evaluate, so that both feel the same force at the
same instant.

[`motion.ts`](../web/src/chain-in-hand/motion.ts) is the chain over a frame,
apart from the page that asks for it. Three properties of it carry the rest of
the piece:

- **A frame goes in pieces**, 480 to the simulated second, from 4 to 16 a
  frame. The motion gives back a record of plain data: how long each piece
  ran, and where every mass and the pivot were at its end. The trails are
  drawn from the record, and the twins are sent by it.
- **It has a budget of 6 ms.** A frame whose physics does not fit runs
  slower than asked, and the time control shows the speed reached
  ([decision 15](decisions.md#15-time-is-a-parameter-and-the-frame-budget-slows-it)).
- **Between frames it changes by events alone**, a closed list, each noted in
  a diary, and its whole state can be taken as a snapshot and given back. A
  session run again from a snapshot with its diary ends alike, bit for bit
  ([decision 81](decisions.md#81-the-chains-motion-changes-by-events-and-is-taken-whole)).

## The twins

A twin is a whole chain, born a hair from the chain and stepped by the same
functions. The fan is dealt out in turn, twin j to share j mod W, so that any
first part of it is spread over all the workers.

- [`twins.ts`](../web/src/chain-in-hand/twins.ts) is the piece's side: when
  twins are born, how they are coloured, held or leashed, and, in one place,
  what is sent to the workers each frame and what comes back.
- [`core/twin-workers.ts`](../web/src/core/twin-workers.ts) is the main
  line's end of the workers. It keeps only the fan's count and what each
  share last reported, and tells the shares what happened to the twins as
  events, in order, with the next frame's command.
- [`core/twin-share.ts`](../web/src/core/twin-share.ts) is a share: the
  states of its twins, advanced by a command and answered with a report. It
  runs in a worker ([`core/twins.worker.ts`](../web/src/core/twins.worker.ts)),
  on the main line where no worker can run, and in the tests, where a share
  is checked to give the same numbers as the piece's own loop, bit for bit.

**The budget.** Each worker may take the frame's free time, until 2 ms before
the screen's next frame, at least 1 ms and at most 10 ms. The twins a budget
cannot carry are dropped from the end of the fan, in an order that keeps the
rest spread evenly, and time never runs slower for them
([decision 20](decisions.md#20-twins-are-dropped-and-time-is-never-slowed-for-them)).
While the frames come late, as where the page draws without a graphics card,
there is no free time to take, and the workers keep 4 ms between them
([decision 52](decisions.md#52-while-the-frames-come-late-the-twins-workers-keep-the-main-lines-4-ms-between-them)).

**What crosses.** A command is a plain record: the time to advance and in how
many pieces, gravity, the shake, the music's forces, and the events since the
last one. A report's buffers are handed over, not copied, and go back to
their worker with a later command, to be filled again
([decision 103](decisions.md#103-a-reports-buffers-go-back-to-its-worker-to-be-filled-again)).
Shared memory would let the page wait for the workers inside a frame, but it
needs two response headers that the site's host does not send.

**The trails of the twins** are joined into curves where the twins move, in
the share, and come back as bytes ready to draw
([decision 97](decisions.md#97-the-twins-trails-are-joined-into-curves-where-the-twins-move)).
[`core/twin-curves.ts`](../web/src/core/twin-curves.ts) and
[`core/worker-curves.ts`](../web/src/core/worker-curves.ts) are pure
functions, so that the same numbers come out wherever they run.

## The trails

The trails are light kept off the canvas, like a long exposure
([`core/trails.ts`](../web/src/core/trails.ts)): drawn into an image of their
own, faded every frame, and added to the canvas through 1 − exp(−x), so that
where many trails cross the light saturates softly instead of clipping. The
image holds half floats where the browser can draw into them, and eight bits
elsewhere.

What leaves the trails is said in one place, the layers
([`drawing.ts`](../web/src/chain-in-hand/drawing.ts),
[decision 96](decisions.md#96-the-trails-are-drawn-in-four-layers-each-a-control-of-its-own)):
lines along the paths and a strobe's stamps, of the chain and of the twins.
Every layer draws into the one image.

A change of the view, by the zoom or the window's size, is where the trails
take two forms:

| | Kept as curves, the piece's default | The image carried, `?trails=layers` |
|---|---|---|
| What is kept | each trail's samples joined into spans of cubic curves, with the image | the image alone |
| In a new view | the recent trails are drawn anew, as fine as when they were drawn, up to sixty-four times nearer | each new pixel reads the old image where the old view saw the same point |
| Its limit | the curves take memory on the card, and what is older than them comes from a copy of the image | a view more than a quarter nearer clears the light it would stretch |
| Where | [`core/sharp.ts`](../web/src/core/sharp.ts), [`core/curves.ts`](../web/src/core/curves.ts), [`core/spans.ts`](../web/src/core/spans.ts) | [`core/trails.ts`](../web/src/core/trails.ts) |

Kept as curves
([decision 68](decisions.md#68-trails-kept-as-curves-behind-the-address)), a
merger joins a trail's samples into a longer span while the curve passes
within 1.5 µm of every sample it skips. A span is 52 bytes: its ends, their
velocities, its colour, and its light and the fade's clock at both ends, so
that its light is right however the half-life has changed since. The spans
sit in a window on the card, in pages by the square of a 16 by 16 grid they
fall in, so that a view draws only the squares it sees. The image is copied
with its view every three half-lives of fade, or sooner when the window is
full; a new view is made from the older copy, faded since, and the spans
since, drawn anew. A mark that stays and browsers without half floats go on
as the image carried.

## The drawing and the view

[`drawing.ts`](../web/src/chain-in-hand/drawing.ts) draws the chain, its
twins, the hand and the pivot.
[`core/lines.ts`](../web/src/core/lines.ts) is the one primitive under them:
a line segment as an instanced quad, anti-aliased by each pixel's distance to
the segment, with ends cut so that segments laid end to end add up to one
even line, for chains whose rods are shorter than a pixel.

The colours are data: thirty-six palettes of seven colours
([`core/palettes.ts`](../web/src/core/palettes.ts)), eleven dark grounds
([`core/grounds.ts`](../web/src/core/grounds.ts)), and the tension's scale
([`core/tension.ts`](../web/src/core/tension.ts)), which paints each rod by
how hard it pulls against the weight it holds at rest.

[`core/view.ts`](../web/src/core/view.ts) is how the world, in metres with
the pivot at the origin, sits on the canvas in pixels, and the camera that
comes up to sixty-four times nearer.
[`core/touches.ts`](../web/src/core/touches.ts) is the rule that lets one
finger grab the chain and two pinch: a finger waits a moment before it grabs.
The passes that go over the whole of an image are cut to the disc the chain
can reach
([decision 62](decisions.md#62-passes-over-the-whole-frame-are-cut-to-the-chains-reach)).

## The controls, the settings and the address

Every control is declared once, in a registry
([`core/parameters.ts`](../web/src/core/parameters.ts), with the piece's own
in [`parameters.ts`](../web/src/chain-in-hand/parameters.ts)). A parameter
steps through a list of values, so that every value a visitor can reach is
one that was chosen and can be written in an address. That one declaration
feeds the control on screen
([`core/controls.ts`](../web/src/core/controls.ts)), its keys and the address
([decision 10](decisions.md#10-one-registry-of-parameters)).

What a visitor asks, by the row or by a key, becomes an event of a closed
list ([`settings.ts`](../web/src/chain-in-hand/settings.ts)): a control to a
value, a switch on or off, the music to a mode, an action. The settings take
the event, the page answers it with what it does to the chain, its twins and
its trails, and the row ([`row.ts`](../web/src/chain-in-hand/row.ts)), the
address and the page's title follow
([decision 88](decisions.md#88-the-rows-controls-and-keys-change-the-piece-by-events)).

The address has two forms
([`address.ts`](../web/src/chain-in-hand/address.ts)). Without a saved
moment, it is the values that differ from how the piece opens, readable. With
one, it is the whole screen in a code after the `#`
([`core/code.ts`](../web/src/core/code.ts)): each control as the place of its
value among the values of a table, in as few bits as they need, then every
rod's angle and rate ([`core/moment.ts`](../web/src/core/moment.ts)). The
table of each version of the code is frozen once published, so that a link
keeps opening as the controls change. The part after the `#` never reaches a
server. The [manual](manual.md#the-address) has what each control writes, and
[Sharing a view](sharing.md) what a link carries.

## The music

Nothing heard leaves the page. Whatever the sound comes from, the microphone,
a file, a tab or the piece's own beat
([`audio/source.ts`](../web/src/audio/source.ts)), each frame hears the
latest samples with the piece's own arithmetic
([`audio/signals.ts`](../web/src/audio/signals.ts), over a Fourier transform
of its own, [`audio/fft.ts`](../web/src/audio/fft.ts)): how loud, the energy
in three bands, whether a hit or a note began, the note the bass holds, and a
kick drum told from a bass note. Each measure is read against the music's own
last seconds, so that music played quietly and loudly moves the piece alike.
Because it is all arithmetic on samples, the tests hear made-up sounds with
the code the page runs.

What the music says goes two ways. Its light is a list of routes, as data
([`core/routes.ts`](../web/src/core/routes.ts)): a route takes one signal to
one target, at a depth, with an attack and a release. Its forces are classes,
one for each ([`forces.ts`](../web/src/chain-in-hand/forces.ts) and
[`forces/`](../web/src/chain-in-hand/forces/)): a speaker's cone that moves
the pivot, a hand that dances the tip through a choreography, a breath, a
gravity that sways, and a chain tuned to the bar. They enter the physics
through the same record as the hand and the shake, so the twins feel them
too. No force acts without a source playing: then the physics is the paper's.

The beat clock ([`audio/beat.ts`](../web/src/audio/beat.ts)) keeps the
music's tempo and where in the beat and the bar it is. It runs on the
browser's audio line ([`audio/beat.worklet.ts`](../web/src/audio/beat.worklet.ts)),
and each frame moves what it says on to the moment the frame hears.

## The site and its build

The site is static: one app with one page for each piece
([`pieces.ts`](../web/src/pieces.ts),
[`vite.config.ts`](../web/vite.config.ts)), every URL in the build relative,
so that any static host serves it from any path
([decision 7](decisions.md#7-one-app-no-framework)). There is no framework;
styling is CSS Modules over design tokens. The one dependency that reaches
the browser is a QR encoder, loaded only when a code is asked for
([`core/qr.ts`](../web/src/core/qr.ts)).

CI builds the app once, tests that build in three browser engines, and, on
`main`, publishes the same build to GitHub Pages
([`ci.yml`](../.github/workflows/ci.yml)). The site counts its visits without
a cookie ([`core/visits.ts`](../web/src/core/visits.ts)), and a meter and a
recorder that the address asks for measure the piece on a device
([Performance, measured](performance.md)).

## How it is tested

- **Against the oracle.** The browser's physics is compared, within 1e-12,
  with answers written by the Python oracle that checked the paper
  ([`physics/`](../physics/README.md)); the normal modes are compared with
  those an eigensolver found.
- **Bit for bit, where code moved.** A share of the twins advances them as
  the piece's own loop did; a share joins the same curves as the page; a
  replay from a snapshot ends as the session it was taken from. These tests
  let the piece's large modules be taken apart without the motion changing.
- **Units beside the code.** Each module has its tests next to it, on plain
  data: the registry, the address and its codes of every version, the curves
  and their window, the hearing on made-up sounds.
- **The documents.** Every address the README and the pages of `docs/`
  publish is read as the piece reads it
  ([`documents.test.ts`](../web/src/chain-in-hand/documents.test.ts)).
- **Every page in three engines.** Playwright opens the built site in
  Chromium, Firefox and WebKit and fails on any error
  ([`web/e2e/`](../web/e2e/)).
- **By looking.** Drawing and interaction are judged by looking at them
  ([decision 9](decisions.md#9-how-correctness-is-tested)).

## Every module

The piece's own modules are in
[`web/src/chain-in-hand/`](../web/src/chain-in-hand/); what a second piece
would share is in [`web/src/core/`](../web/src/core/),
[`web/src/physics/`](../web/src/physics/) and
[`web/src/audio/`](../web/src/audio/).

**The piece, `chain-in-hand/`**

| Module | What it holds |
|---|---|
| `main.ts` | the page: the gestures, the frame, and the answer to each event |
| `motion.ts` | the chain's motion over a frame, its events, diary and snapshot |
| `twins.ts` | the twins: their birth, colours, lens and leash, and what crosses to the workers |
| `drawing.ts` | what a frame shows, and the trails' layers |
| `settings.ts` | the piece's events, and the settings the address carries |
| `row.ts`, `dance-row.ts` | the row of controls and its keys; the dance's own row |
| `parameters.ts` | the piece's parameters, each declared once |
| `address.ts`, `title.ts` | what the address carries; the page's title, which names a bookmark |
| `music.ts` | the ways the music can act, each a list of routes and perhaps a force |
| `forces.ts`, `forces/` | the music's forces on the chain, a class each, and the dance's choreography |

**The physics, `physics/`**

| Module | What it holds |
|---|---|
| `chain.ts` | accelerations and rod tensions, in one pass along the chain |
| `step.ts` | RK4 on the angles, stepped by the tension |
| `drive.ts` | gravity, the shaken pivot, the hand and the music's forces, as one record |
| `modes.ts` | the normal modes of the equal chain, from the Laguerre polynomials |
| `resample.ts` | the same motion on a chain of another number of masses |

**The shared core, `core/`**

| Module | What it holds |
|---|---|
| `twins.ts` | the fan: where each twin is born, the order they are dropped in, their fading, the lens and the leash, and their budget |
| `twin-workers.ts`, `twin-share.ts`, `twins.worker.ts` | the workers' two ends, and the frames' rhythm that sets their budget |
| `twin-curves.ts`, `worker-curves.ts` | the twins' tips as curves, and where each batch a report brings back goes |
| `trails.ts` | light kept off the canvas: the fade, the soft curve, the mark, the image carried |
| `sharp.ts`, `curves.ts`, `spans.ts` | trails kept as curves: the copies of the image, the spans and their merger, the window on the card |
| `lines.ts` | line segments on bare WebGL2 |
| `stage.ts`, `view.ts`, `touches.ts` | the canvas, how the world sits on it with the camera, and the fingers |
| `palettes.ts`, `grounds.ts`, `tension.ts`, `color.ts` | the colours |
| `parameters.ts`, `controls.ts`, `icons.ts` | the registry of parameters, the row made from it, and its icons |
| `code.ts`, `moment.ts` | a screen in a few letters, and a moment of the chain |
| `link.ts`, `qr.ts` | the address shared, and shown as a QR code |
| `routes.ts`, `music.ts` | from what the music says to what it lights; the music's group in the row |
| `meter.ts`, `perf.ts`, `visits.ts` | the meter and the recorder the address asks for; the visits counted |

**The hearing, `audio/`**

| Module | What it holds |
|---|---|
| `source.ts`, `devices.ts`, `output.ts` | where the music comes from, which microphone, and when a sample sounded |
| `signals.ts`, `fft.ts` | what the piece hears, a record a frame |
| `beat.ts`, `beat.worklet.ts` | the beat clock, and its place on the audio line |
| `demo.ts` | the piece's own beat, a function of time |
