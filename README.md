# One key dive

A demo of a universe worked out from one key, with nothing stored. It runs in the browser:

**https://davidtswanson903.github.io/one-key-dive/**

[![A living world with a ring, two storms and its seas, seen from orbit](preview.png)](https://davidtswanson903.github.io/one-key-dive/)

One dive leads from the web of galaxies into a galaxy, to a star, its planets and moons, and down to the shore of a
world. There are no maps, no models and no pictures: every place is worked out on your graphics card, at the moment you
look at it, from the key. Time runs both ways. Galaxies turn, stars age and burst, planets go round, and worlds have
weather and seas.

## Moving around

| | |
| --- | --- |
| Click | fly to a galaxy, star, planet or moon, or land on a spot of a world |
| Scroll, drag | go in or out, turn |
| Space | dive, or stop |
| B | back to where you were |
| W A S D | move, once you are low |
| , and . | earlier and later |
| N | now |
| L | watch the star's life |
| H | hide the words |

The buttons at the bottom go to a random planet, moon or star, or to a black hole, a pulsar, a supernova, a sea, a storm
or a living world. *How it works* tells the rest.

The key is part of the address, so a link leads to the same universe:
[`?key=324`](https://davidtswanson903.github.io/one-key-dive/?key=324).

## What it needs

A browser with WebGL 2 that can draw floating point pictures, and a fairly strong graphics card. The first visit takes
half a minute or so to get ready, while the card's programs are prepared. It fits a phone's screen, but is made for
a larger one.

## In here

- `index.html` is the whole page, in one file. It also works saved to disk.
- `update.py` makes it from a new version of the page: it sets the description, puts the font into the file and keeps the
  key in the address.
- `font/` holds the font, Outfit, under the SIL Open Font License 1.1 (`font/OFL.txt`).

The code is free to use, under the MIT License (`LICENSE`).
