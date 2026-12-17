# A Birthday Surprise — setup guide

A single-page, no-backend birthday website. Open it, personalize it, send it.

## Run it

Easiest: double-click `index.html`.

Better (live reload while you edit): open the folder in VS Code, install the
**Live Server** extension, right-click `index.html` → *Open with Live Server*.

Nothing to install, no build step, no server required.

## Personalize it

Everything you'll want to change is in **one place**: the `birthdayConfig`
object at the very top of `script.js`, under the banner that says
`PERSONALIZATION AREA`.

| What you want to change | Where |
|---|---|
| Their name, your name, the date | `bestFriendName`, `yourName`, `birthdayDate` |
| Opening screen text | `splashEyebrow`, `splashTitle`, `splashSubtitle` |
| Long-distance paragraph | `distanceParagraph` |
| The letter | `birthdayLetter` |
| Photo captions | `memoryCaptions` |
| Cake wish message | `cakeMessage` |
| The three gift messages | `gifts` |
| Timeline years and text | `timeline` |
| Final message | `finalMessage` |
| Number of balloons / candles | `balloonCount`, `candleCount` |

Long text sits between `backticks` — line breaks are kept exactly as you type
them, so you can write it like a real letter.

## Swap the media

The files in `assets/` are placeholders. The quickest way to replace them is to
keep the same file names:

```
assets/
├── images/
│   ├── photo1.jpg … photo8.jpg   ← your photos (portrait works best)
│   ├── hero.jpg
│   └── video-poster.jpg          ← thumbnail shown before the video plays
├── videos/
│   └── birthday-video.mp4        ← your video
└── audio/
    └── birthday-music.mp3        ← your music
```

Drop your files over those, refresh, done. If you'd rather use different names,
update the `memories`, `birthdayVideo`, `videoPoster` and `backgroundMusic`
values in the config instead.

Adding more photos: add more paths to `memories` and matching entries to
`memoryCaptions`. The gallery grid adjusts itself.

**Nothing breaks if a file is missing.** A missing video shows a tidy
placeholder card, a missing song disables the music button, and a missing photo
leaves a soft gradient in its place.

## Send it

Any static host works, free ones included — drag the whole folder onto
[Netlify Drop](https://app.netlify.com/drop), or push it to GitHub and turn on
GitHub Pages. You'll get a link you can text her.

One thing to check before you send: photos and videos are the heavy part. If
your video is over ~20 MB, compress it first, or it'll take a while to load on
mobile data.

## Files

```
index.html   structure of the eleven chapters
style.css    design tokens, layout, animations (sections numbered in comments)
script.js    config at the top, then the interactions
```

## Good to know

- The music only starts after she taps "Open your surprise" — browsers block
  audio before that, so this is by design.
- Balloon pops are generated in code, not a sound file, so there's nothing to
  add there.
- Reduced-motion settings are respected: if her phone has motion effects turned
  down, the animations quiet down automatically.
