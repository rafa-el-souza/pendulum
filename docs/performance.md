# Performance, measured

What sets the time of a frame of the first piece,
[Pendulum](https://pendulum.rafasouza.dev.br/), how to measure it on a
device, and what was measured so far: what held the frames back, what was
done about it, and what each change gave. Every number here comes from an
entry of the [decisions](decisions.md), which says how it was taken.
[How the piece is made](architecture.md) says what the parts named here are.

- [What a frame has to fit](#what-a-frame-has-to-fit)
- [Measuring on a device](#measuring-on-a-device)
- [The recorder](#the-recorder)
- [What things cost](#what-things-cost)
- [What was slow, and what each change gave](#what-was-slow-and-what-each-change-gave)
- [How a change is checked](#how-a-change-is-checked)
- [Where the numbers come from](#where-the-numbers-come-from)

## What a frame has to fit

A screen at 60 Hz gives a frame 16.7 ms. Three things can hold it back, and
they differ by device and by setting: the page's main line, the twins'
workers, and the graphics card. The piece gives each a rule for when the time
runs out, and none of them lets the frames pile up.

| What | Its time a frame | When it does not fit |
|---|---|---|
| The chain's physics, on the main line | 6 ms | time runs slower than asked, and the time control shows the speed reached ([decision 15](decisions.md#15-time-is-a-parameter-and-the-frame-budget-slows-it)) |
| The twins, in workers | the frame's free time, until 2 ms before the screen's next frame, from 1 to 10 ms each worker | the twins that do not fit are dropped from the end of the fan, which grows sparser and stays whole; time is never slowed for them ([decisions 20](decisions.md#20-twins-are-dropped-and-time-is-never-slowed-for-them) and [51](decisions.md#51-the-twins-move-in-workers-and-the-chain-is-computed-a-frame-ahead)) |
| The twins, while the frames come late | 4 ms between the workers, never less than 1 ms each | as above; a page that is already late takes no free time, so that it is not given more twins than it can draw ([decision 52](decisions.md#52-while-the-frames-come-late-the-twins-workers-keep-the-main-lines-4-ms-between-them)) |
| The drawing | no budget of its own | the frames come later, which the two rows above answer |

The free time is measured against the screen's own rhythm, read from the last
frames, and not against the frames as they come: a page that falls behind
would otherwise take its own delay for free time. A frame longer than a
thirtieth of a second, as after a hidden tab, moves the chain by a thirtieth
only, so that it never jumps.

## Measuring on a device

Two instruments are in the published piece, and the address asks for them.
Neither sends anything anywhere.

**The meter, `fps=1`.** A line in a corner: the frames a second over the
last half second and, with the trails kept as curves, what the last remake of
their image cost, which of the trails' two mechanisms draws, the memory the
curves take on the card, and the seconds of motion they keep
([decisions 68](decisions.md#68-trails-kept-as-curves-behind-the-address)
and [70](decisions.md#70-the-curves-can-keep-more-and-a-snapshot-keeps-all-its-light)).
It answers at a glance whether a setting holds the screen's rhythm on a
device:
[4 096 twins with the meter](https://pendulum.rafasouza.dev.br/?twins=4096&fps=1).

**The recorder, `perf=1`.** It records where each frame's time goes and saves
the record as a file, to compare a device, a setting or a change of the code
before and after. The next section says how.

## The recorder

1. Open the view to measure with `perf=1` added to its address, as
   [4 096 twins, recorded](https://pendulum.rafasouza.dev.br/?twins=4096&perf=1).
   The recorder's keys leave the address as the page opens, so that no link
   shared or saved carries them.
2. Leave the tab in front. A line in the top right corner counts twenty
   seconds of warm-up, then twenty of recording. A hidden tab draws no
   frames.
3. The record is saved as a file on the device, named
   `pendulum-perf-` and the instant, and the line becomes a link to save it
   again.

| In the address | What it sets |
|---|---|
| `perf=1` | the recorder |
| `perfwarm=5` | the seconds before the record begins, 20 unless asked, up to 600 |
| `perfspan=60` | the seconds recorded, 20 unless asked, up to 600 |
| `perflabel=before` | a word for the file's name, to tell two records apart |

To compare, record the same address twice, with a label for each, and touch
nothing meanwhile: the chain starts the same way every time.

**What the file holds.** JSON, in three parts. `header` says what the record
was made on: the address asked, the browser, the cores, the canvas's size,
the graphics card's name, how many workers carried the twins and whether
they ran on the main line, and which mechanism drew the trails. `columns`
has a list for each measure, a number a frame. `shares` has, for each frame,
the reports the workers sent back in it, five numbers each: the share, the
milliseconds it spent, the twins it was asked for, those it advanced, and
the pieces.

| Column | What it is, a frame |
|---|---|
| `t` | the frame's instant, in ms |
| `total` | the main line's time in the frame, in ms |
| `music`, `chain`, `take`, `draw`, `bear`, `show`, `send` | the time of each stage, in ms, in the order they run ([One frame, in order](architecture.md#one-frame-in-order)) |
| `draw.see`, `draw.fan`, `draw.trails`, `draw.gl` | the four parts of `draw`, already counted in it |
| `gpu` | the graphics card's time for the frame, in ms, where the browser can tell it; empty where it cannot, and −1 where the card's timer was disturbed |
| `simulated` | the seconds of motion the frame drew |
| `n` | the chain's masses |
| `alive`, `asked`, `affordable` | the twins that move, those asked for, and those the budget carries |
| `budget` | the time each worker may take, in ms |
| `screen`, `period`, `late` | the screen's period and the frames' period, eased, in ms, and whether the frames come late |
| `reached` | the share of the speed asked for that the motion keeps |
| `waited` | the frames a snapshot of the trails has waited for the workers to be in step |

A few lines of Node read a record: the mean and the 99th percentile of the
main line's time, of its largest stages and of the card's.

```js
// node read.mjs pendulum-perf-….json
import { readFileSync } from "node:fs";

const { header, columns } = JSON.parse(readFileSync(process.argv[2], "utf8"));
console.log(header.search, "·", header.renderer, "·", header.frames, "frames");
for (const name of ["total", "chain", "take", "draw", "send", "gpu"]) {
  // the card's time is empty where it never answered, and −1 where disturbed
  const ms = columns[name]
    .filter((value) => value !== null && value >= 0)
    .sort((a, b) => a - b);
  if (ms.length === 0) continue;
  const mean = ms.reduce((sum, value) => sum + value, 0) / ms.length;
  const high = ms[Math.floor(0.99 * (ms.length - 1))];
  console.log(name, "mean", mean.toFixed(2), "ms · 99th", high.toFixed(2), "ms");
}
```

The recorder times the main line and the workers, and asks the card for its
own time. It does not tell the browser's own work apart, such as its garbage
collector's: for that, the browser's trace was read beside the record ([decision 103](decisions.md#103-a-reports-buffers-go-back-to-its-worker-to-be-filled-again)).

## What things cost

Measured on two cores of a 2020 laptop processor, without a graphics card
([decisions 5](decisions.md#5-the-physics-in-the-browser-rod-tensions-on-the-cpu-rk4-stepped-by-the-tension)
and [51](decisions.md#51-the-twins-move-in-workers-and-the-chain-is-computed-a-frame-ahead)).

| What | Cost |
|---|---|
| One evaluation of the chain, accelerations and tensions | about 37 ns a mass, in proportion up to 100 000 masses |
| A double pendulum's physics, at 960 steps a second | 0.007 ms a frame |
| 128 masses through a whip's crack | 3.3 ms a frame, 8.9 ms at the peak |
| 512 masses thrown hard | about 50 ms a frame: here the 6 ms run out, and time runs slower |
| One twin, a frame, at 0.8 of real time | 0.0025 ms with 2 masses, 0.013 with 8, 0.052 with 16, 0.16 with 32, 0.63 with 64 |

So 4 ms of one core carry 1 333 twins of two masses, 250 of eight and 5 of
sixty-four, and seven workers at 10 ms each carry all 4 096 up to eight
masses. With few masses the twins' motion is cheap, and what was slow, below,
was nearly all on the way from their motion to the screen.

## What was slow, and what each change gave

Oldest first. Each row's entry has the whole measurement, and what the change
cost.

| Entry | What held the frames back, what was done, and what it gave |
|---|---|
| [51](decisions.md#51-the-twins-move-in-workers-and-the-chain-is-computed-a-frame-ahead) | **Slow.** The twins had 4 ms of the one core that also draws.<br>**Done.** The twins move in workers, one for each core but one, and the chain is computed a frame ahead.<br>**Gave.** The twins get each core's free time. Without a graphics card, on a page told of four cores, as many frames a second as before with about as many twins: the drawing was what cost there. |
| [52](decisions.md#52-while-the-frames-come-late-the-twins-workers-keep-the-main-lines-4-ms-between-them) | **Slow.** On two cores without a graphics card, the one worker took 1 ms while the frames came late: 67 to 143 twins in the default view, where the main line had carried 256 to 365.<br>**Done.** While the frames come late, the workers keep the main line's 4 ms between them.<br>**Gave.** 311 to 370 twins in the default view. With more masses they stay fewer than on the main line. |
| [62](decisions.md#62-passes-over-the-whole-frame-are-cut-to-the-chains-reach) | **Slow.** Without a graphics card a frame is nearly all passes over every pixel.<br>**Done.** The passes over a whole image are cut to the disc the chain can reach, about 55% of the frame.<br>**Gave.** Frames a second from 10.1 to 15.6 with the twins as chains at 1280 by 720, and from 20.2 to 30.8 at a phone's 390 by 844. Not a pixel differs. |
| [95](decisions.md#95-a-share-of-the-twins-can-join-its-twins-trails-into-curves-where-it-runs) | **Slow.** Joining trails into curves took a square root by `Math.hypot`, which guards against sums a trail never comes near.<br>**Done.** A plain square root.<br>**Gave.** 28 to 38% less time in the merger, in a bench of 627 000 curves, the curves the same byte for byte. |
| [97](decisions.md#97-the-twins-trails-are-joined-into-curves-where-the-twins-move) | **Slow.** With two masses and 4 096 twins, joining the twins' trails into curves took most of the main line's frame.<br>**Done.** Each share joins its own twins' trails where it runs, and sends back bytes ready to draw.<br>**Gave.** The main line's time a frame from 6.0 to 1.7 ms on average, and from 10.3 to 4.0 ms at the 99th percentile; with eight masses, from 3.3 to 1.8 ms. Each worker's report takes 30% longer. |
| [99](decisions.md#99-the-window-of-curves-grows-on-the-graphics-card-a-piece-at-a-time) | **Slow.** The pool of curves on the card doubled when full, and each doubling copied it and sent it to the card whole: 3, 6, 15 and 28 ms as it grew to 32 MB.<br>**Done.** The pool is made of pieces of 2 MB, each made as it is first needed.<br>**Gave.** The frames that grew the pool, 11.5 and 16.0 ms in the trails, are gone; the slowest frame's trails take 2.9 ms. |
| [101](decisions.md#101-the-card-is-asked-once-whether-an-image-of-a-kind-can-be-drawn-into) | **Slow.** Each new image of the trails asked the card whether it could be drawn into, and the answer waited behind all the card had been given: 21 to 42 ms at each of the first three snapshots, enough to miss a frame.<br>**Done.** The card is asked once for each kind of image.<br>**Gave.** Those snapshots take half a millisecond or less, and the screen misses no frame near them. |
| [103](decisions.md#103-a-reports-buffers-go-back-to-its-worker-to-be-filled-again) | **Slow.** The workers' reports brought the page about 100 MB a second of buffers made anew, for the collector to free: a full collection about twice a second, each followed by 11 to 21 ms of sweeping.<br>**Done.** The page hands each buffer back to its worker, to be filled again.<br>**Gave.** In 41 s, full collections from 81 to 3 and late frames from 10 to none but the recording's first. It costs the main line about 0.2 ms a frame. |

Two were measured and left out. Batching each worker's twins in one array had
been estimated at one and a half to two times faster; measured first, the
chain's own arithmetic, which batching leaves as it is, was 70 to 88% of a
twin's cost, so it could gain 1.4 times at most with two masses and 1.15 from
sixteen up (decision 51). Single precision on the graphics card holds
numerically, and becomes necessary only for tens of thousands of pendulums at
once (decision 5).

## How a change is checked

A change made for speed must leave the screen as it was, and is checked
three ways before it is measured:

- **Bit for bit, in the unit tests.** A share advances its twins as the
  piece's own loop did, and joins the same curves as the page; a share handed
  its buffers back reports the same, number for number, as one handed none.
- **Byte for byte, in the browser.** The build before and the build after
  run side by side on the page's own clock, stepped a frame at a time, so
  that a slow machine draws what a fast one draws. Over some dozens of cases,
  the screen read back and the saved moment's code must be the same. Where a
  change moves something by a frame, the entry says which pixels differ and
  by how much, as decision 97 does.
- **Then on the device**, with the recorder, the same address before and
  after.

## Where the numbers come from

Three places, and each entry says which. The costs of the physics are from
two cores of a 2020 laptop processor. The frames a second without a graphics
card are from headless Chromium drawing on the CPU, as CI's browsers do: a
worst case for the drawing, where a frame is nearly all passes over pixels.
The main line's times, the stalls and the collections are from a desktop
with a graphics card, read from the recorder's files and the browser's
traces.

No phone has been measured with the recorder yet. What a frame's budget
should be on the devices the piece is meant for is still among the
[open questions](decisions.md#open).
