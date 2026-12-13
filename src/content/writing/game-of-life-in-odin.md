---
title: What building Game of Life taught me about Odin
date: '2026-10-28'
sources:
  - url: https://www.reddit.com/r/opensourcez/comments/1xheb57/an_interesting_language_that_we_all_need_to_see/
    date: '2026-10-28'
---
What got me into Odin was how simple it felt. I liked Zig's approach to simplicity too: it gives you fewer abstractions and leaves more of the work visible. But while I was learning Zig without a language server, I kept writing little helpers for things I wanted to do. Odin felt like a different take on simplicity. Getting started felt like less work.

## I wanted to make something with it

I built [Conway's Game of Life](https://github.com/abhijitswain0x0/odin-life) with Odin and raylib. Odin ships raylib as a vendor library, so I didn't need a separate package manager to pull it in. I could get straight to making the thing I wanted to play with: a grid where you draw cells, run the simulation and see what they turn into.

The rules fit in a sentence: a live cell survives with two or three live neighbours, and a dead cell becomes alive with exactly three. The more interesting part is getting to try things. You can pause, step through a generation, stamp in a pattern, undo an edit or change the speed. Stepping through a pattern slowly is a different experience from watching it run on its own.

That project was a better introduction to Odin than reading about the language on its own. The Zig comparison is really about how it felt to learn the two, not about which one is better. With Odin, having raylib ready to use meant I could spend my time on Game of Life. It made programming feel fun again.
