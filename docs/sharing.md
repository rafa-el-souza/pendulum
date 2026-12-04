# Sharing a view

Every view of the first piece, [Pendulum](https://pendulum.rafasouza.dev.br/),
is an address: a link opens the piece as it was set, with nothing kept on a
server. This page says how to share a view, what a link carries, and has
views to try.

- [How to share](#how-to-share)
- [What a link carries](#what-a-link-carries)
- [Views to try](#views-to-try)
- [Writing an address by hand](#writing-an-address-by-hand)

## How to share

As a control changes, the address in the browser's bar changes with it, so
copying it at any moment shares the piece as it is set.

| To | Do |
|---|---|
| Share the controls as they are | Copy the address from the browser's bar. |
| Share this very moment of the chain | `S`, then copy the address. |
| Send the link to someone | `H`, the device's own sheet for sharing; where there is none, it copies the address. |
| Open the view on another device | `O`, a QR code of the address. |

`H` and `O` are also in the screen's group of the row of controls
([manual](manual.md#the-screen)).

## What a link carries

- **The controls.** An address carries every value and switch that differs
  from how the piece opens, and how near the view is. Opened, the chain
  starts from its start under those controls.
- **A moment, once saved.** `S` adds the whole screen in a short code after
  the `#`: every control and switch, whether the piece was paused, which way
  time ran, and where every rod was and how fast it turned. Opened, the
  chain is there again, under a title that names the view and the minute it
  was saved. That part of an address never reaches a server.
- **Not the twins, nor the trails.** The twins are born again as the link
  opens, and the trails start empty: neither fits in an address. And even a
  moment restored exactly parts from the motion it was saved from within
  seconds, where the motion is chaotic, since every machine steps time in
  frames of its own. A link shares where a motion starts and how it is
  drawn, not a recording of it.

## Views to try

Each link opens the piece from its start under the controls it names. Grab
the chain, change what you like, and the address in the bar is yours to
share.

- [The chain stands on its head](https://pendulum.rafasouza.dev.br/?shake=1200&n=3&twins=0): three masses over a pivot shaken 1 200 times a second, as Kapitza's pendulum.
- [A rope](https://pendulum.rafasouza.dev.br/?n=512&twins=0&trail=1): 512 masses, let go from one side.
- [A normal mode, kept](https://pendulum.rafasouza.dev.br/?mode=3&amplitude=20&n=16): sixteen masses in the paper's third mode, 20° either way: the chain keeps the mode's shape, and its twins stay on it.
- [The same mode, broken](https://pendulum.rafasouza.dev.br/?mode=3&amplitude=90&n=16): at 90° the shape breaks up, and the twins' fan opens.
- [The twins held](https://pendulum.rafasouza.dev.br/?fade=3&hold=0.05&twins=4096&twinlines=0): 4 096 twins held within 5 cm of the chain, a blade along the way chaos stretches them.
- [The twins as dust](https://pendulum.rafasouza.dev.br/?look=1&fade=0&twins=4096): 4 096 twins, each a point of light, left to stay: in some seconds, sparks over the whole disc.
- [A strobe](https://pendulum.rafasouza.dev.br/?twins=0&lines=0&strobe=4&trail=10): the chain alone, stamped whole at even times, the stamps fading slowly.
- [A black body's colours](https://pendulum.rafasouza.dev.br/?twins=4096&palette=black-body&white=3): the fan in the colours of a black body, which never turn white.
- [Tension under Jupiter's gravity](https://pendulum.rafasouza.dev.br/?twins=0&tension=1&n=8&g=24.79&trail=10): eight masses, each rod and its trail in the colour of its tension.

## Writing an address by hand

An address can be written as well as copied: `?n=8&g=1.62&tension=1` is
eight masses under the Moon's gravity, each rod in the colour of its tension.
The manual lists [what each control writes](manual.md#what-each-control-writes)
and [what the address alone can ask](manual.md#asked-of-the-address-alone).
