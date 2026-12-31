# One key dive

A demo of a universe worked out from one key, with nothing stored. It runs in the browser:

**https://davidtswanson903.github.io/one-key-dive/**

[![A living world with a ring, two storms and its seas, seen from orbit](preview.png)](https://davidtswanson903.github.io/one-key-dive/)

One dive leads from the web of galaxies into a galaxy, to a star, its planets and moons, and down to the shore of a
world. There are no maps, no models and no pictures: every place is worked out on your own machine, at the moment you
look at it, from the key. Time runs both ways. Galaxies turn, stars age and burst, planets go round, and worlds have
weather and seas.

Close to the ground, every spot has a past of its own. What happened to the world happens there again, small, one step
after the other, and leaves ropes of lava, ripples, crystals, pools and stones. On a living world 36 kinds of plants grow
at every spot, each passed on from parent to child, with small mistakes, from a founder to this place. Two panels show
both, over the same picture:

Press **Sound** to hear where you are. Every sound is made in the page from what is there: the wind that bends the trees, the breaker on the screen, thunder that comes later the farther its flash was. Where there is no air, slow turning is told as tones instead.

| Ground | Plants |
| --- | --- |
| [![A moon of ice, and the eight steps that made the ground there](pictures/ground.jpg)](pictures/ground.jpg) | [![A rainforest, and the list of the kinds that grow in it](pictures/plants.jpg)](pictures/plants.jpg) |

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
| P | watch a world's past |
| G | what happened to the ground you stand on, step by step. Click a stone for its own past |
| F | the plants around you. Click one to read about it, and walk to the nearest |
| M | sound on and off. The Sound button also shows what you hear, piece by piece, and plays any piece alone |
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
- `parts/` holds what it is made of: the dive, the ground and the plants. Each is a page of its own that does one thing.
- `join/` holds what brings them together: the ground and the plants stand in the dive's light, air and weather, on its
  hills, and follow from its key.
- `update.py` puts it all into `index.html`. Given a new version of one of the three pages, it takes the part from it
  first, and stops if that page has changed where the parts meet.
- `font/` holds the font, Outfit, under the SIL Open Font License 1.1 (`font/OFL.txt`).

The code is free to use, under the MIT License (`LICENSE`).
