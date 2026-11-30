# Prasanthini — My Favourite Story, My Forever Goddess

A cinematic, single-page birthday love story for **3 December 2026**.
Twelve scenes, real photographs, a 30-second film, working counters in **Asia/Kolkata** time,
a candle-blowing cake, a gift box, six balloons and a letter that types itself out.

Everything is plain **HTML + CSS + JavaScript**. No build step, no framework, no backend, no paid API.
It runs from a folder and deploys free on GitHub Pages.

---

## 1. The folder

```
prasanthini/
├── index.html              the page (structure only)
├── css/
│   └── style.css           all styling, animation and responsive rules
├── js/
│   ├── config.js           ← EVERY word, date, caption and reason lives here
│   └── main.js             the behaviour (you should not need to touch this)
├── assets/
│   ├── photos/
│   │   ├── portrait-01…04.jpg   the four portraits in Scene 03
│   │   ├── memory-01…12.jpg     the twelve polaroids in Scene 04
│   │   ├── final.jpg            the full-screen photo in the final scene
│   │   └── _source/             your original WhatsApp files (not deployed)
│   ├── music/
│   │   └── tamil-love-theme.wav  original Tamil-style theme (Mohanam)
│   ├── video/
│   │   ├── our-film.mp4          the 30-second film (720×1280, 6 MB)
│   │   └── our-film-poster.jpg   the still on its cover
│   └── voice/                    put your own recording here
├── .gitignore
├── .nojekyll
└── README.md
```

Only `config.js` needs editing. Keep the quotes, the commas and the `{ }` exactly where they are.

---

## 2. Preview it on your computer

Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

> Do not double-click `index.html`. Photos and audio still work, but browsers block some
> features on `file://` — a local server behaves exactly like the real site.

To preview on your phone, keep the server running and open `http://<your-computer-IP>:8000`
on the same Wi-Fi. On Windows, find the IP with `ipconfig` (look for IPv4).

---

## 3. Put it online — free, on GitHub Pages

0. **Your word is already set**, and it works at any hour on any day — there is no date gate anywhere
   in this file. To change the word, edit `lock.password` in `js/config.js`; capitals and spaces are
   forgiven when she types it. (The word is not written down in this README on purpose — it is only in
   `js/config.js`, and §8 shows how to hide it even from there.)
1. Create a **new repository** on GitHub. Name it `prasanthini` — the name becomes the end of the
   link, so keep it short and lowercase (not her full name, for privacy).
   > **Privacy note:** on a free GitHub plan the repository is **public**. Anyone with the URL can see
   > the photos. Use a name that doesn't include her full name, and read §8 before uploading anything
   > you wouldn't want a stranger to find.
2. Upload the contents of this folder (not the folder itself) — `index.html` must sit at the repo root.
   Drag-and-drop on github.com works; or, in a terminal:
   ```bash
   git init
   git add .
   git commit -m "our story"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)** → **Save**
4. Wait 1–2 minutes. Your link appears at:
   `https://<your-username>.github.io/<repo-name>/`

   For your account and the repo named `prasanthini`, that is exactly:

   ```
   https://mithunharishwar.github.io/prasanthini/
   ```

   Short version, already made for you: `https://tinyurl.com/for-ammu`

That link is the gift. Send it on the morning of 3 December.

---

## 3b. The link and the QR card

The short link you saw in those ads (`ourmoment.live/s/jYYXiF`) works because that company owns the
domain and hosts the page on it. Yours is hosted by GitHub instead, so the domain carries your
username. Two ways to make it just as short and just as pretty:

**A. Keep GitHub's own link.** It is `https://<your-username>.github.io/prasanthini/` — about 40
characters, and it never expires, never asks for a login, and works on any phone at any hour.

**B. Shorten it (free, no account).** Paste this into your browser, one line, with your name and a
word you like on the end:

```
https://tinyurl.com/api-create.php?url=https://YOURNAME.github.io/prasanthini/&alias=ammu1203
```

It answers with something like `https://tinyurl.com/ammu1203`. If the alias is taken, change it.

Then open **`share-qr.html`** — it ships inside this folder, so it lives at
`https://YOURNAME.github.io/prasanthini/share-qr.html` — and it already knows the address of the page
it's sitting on:

1. Paste the link in the box (or press *Copy link* first).
2. **Save card** → a 1080 × 1350 PNG: her name, the QR, the link, gold on ivory. That is the image
   you send, or print, next to the word.
3. **QR only** → just the square, if you want to place it on something yourself.
4. **Print / PDF** → paper for the envelope.

The QR is drawn on your own device — no QR website, no tracking, no upload. The page is `noindex`, so
it never shows up in a search, and it never displays the password.

Whatever you choose, the link only ever opens the door. Without the word it is a closed door with her
name on it.

---

**Updating later:** edit `config.js` (or replace a photo), then `git add . && git commit -m "update" && git push`.
GitHub Pages redeploys in about a minute. If a change doesn't appear, hard-refresh
(`Ctrl + Shift + R`, or on iPhone: close the tab and reopen).

A custom domain is optional and not needed — it would cost money.

---

## 4. Editing the words

Open `js/config.js`. The sections are numbered in the same order as the scenes:

| Section | What it controls |
|---|---|
| `her` | her name, age, birthday, how the date reads |
| `us` | 7 May 2024, the "2 years, 6 months and 26 days" line, timezone |
| `identity` | title, subtitle, "A Story Called Us", tagline |
| `intro` | the opening lines, the button, the small hint under it |
| `beginning` | Scene 02 paragraphs, timeline, counter label |
| `portraits` | Scene 03 photos + the four compliments |
| `gallery` | Scene 04 photos, captions, dates, places, the quote |
| `reasons` | the 21 cards |
| `letter` | the full letter, salutation, closing, signature |
| `cake` | Scene 07 wording |
| `gift` | the secret message |
| `wishes` | the six balloons |
| `voice` | the audio file and its empty-state text |
| `counters` | headings and unit labels |
| `finale` | the last screen and the closing lines |
| `music` | background track |
| `credits` | the tiny footer lines |

**Rules of thumb**

- Text goes inside `"double quotes"`.
- A new paragraph in the letter is a new `"line",` inside the `paragraphs: [ ... ]` list.
- To add a reason, copy one `"…",` line. If you go past 21, also update the card label `xx / 21` in `main.js`.
- Don't remove the commas between items.

**Rules for writing that sounds like you, not like a website**

- One specific detail beats three adjectives. "The way you steal my hoodie" beats "your amazing personality".
- Short sentences land harder. Read each line out loud; if you wouldn't say it, cut it.
- Never invent a place, a date or an event. Empty `date` and `place` fields stay invisible until you fill them.

---

## 5. Adding your own photographs

**The simple way — replace a file, keep the name**

| Replace this | With | Used in |
|---|---|---|
| `assets/photos/portrait-01.jpg` … `-04.jpg` | your photos, same filenames | Scene 03 |
| `assets/photos/memory-01.jpg` … `-12.jpg` | your photos, same filenames | Scene 04 |
| `assets/photos/final.jpg` | her favourite photo | final scene |

Portrait framing is **4:5** — a vertical phone photo is perfect. Keep each file under ~400 KB.

**The flexible way — add more photos**

Drop new files into `assets/photos/` and add entries in `config.js`:

```js
{ src: "assets/photos/memory-13.jpg", caption: "The day we got lost and didn't mind.", date: "Aug 2025", place: "Chennai" },
```

The gallery scrolls sideways, so 12 or 20 both look right. The four portraits are a fixed 2×2 mosaic —
if you add a fifth, it will continue gracefully but the composition is tuned for four.

**Compressing photos** (do this before uploading — it keeps the page fast on mobile data):

```bash
python -c "from PIL import Image; im=Image.open('in.jpg'); im.thumbnail((1200,1600)); im.save('out.jpg', quality=84, optimize=True)"
```

`_source/` holds the original WhatsApp files. It is listed in `.gitignore`, so it will **not** be
uploaded to GitHub — that's intentional: it doubles the repo size for no benefit.

---

## 6. Music

The site ships with an **original Tamil-style instrumental** composed for it:
`assets/music/tamil-love-theme.wav` — Mohanam raga, a bansuri-like lead, veena plucks and a tanpura
drone, just over a minute, looping. It is royalty-free because it was made here, so it can live in a
public repository without any copyright problem.

If you would rather use a real song, use one you own or bought, drop it in `assets/music/`, and:

1. Put the file in `assets/music/`, e.g. `our-song.mp3`.
2. In `config.js`:
   ```js
   music: { src: "assets/music/our-song.mp3", title: "Our song", missing: "…" }
   ```

Music starts when she taps **OPEN YOUR BIRTHDAY SURPRISE** (browsers require that first tap).
If it doesn't start, the little note at the bottom-left plays it.

Keep the track under ~5 MB. A 3-minute MP3 at 128 kbps is about 3 MB — fine.

---

## 7. Your voice note

Scene 10 plays **`assets/voice/for-ammu.mp3`** — **6:20**, the final mix: your voice-over first,
then every song in the order you sang them.

It is your own render (`Birthday_Medley_Enhanced-final`), tone-tidied rather than re-imagined:

| Step | Why |
|---|---|
| declip | your export peaked at **+2.2 dBFS** — 170 samples flat against full scale |
| high-pass 50 Hz | sub-rumble that only ate headroom |
| −1.5 dB at 300 Hz | the boomy box the phone mic adds |
| +2 dB at 3.5 kHz | presence, so words sit in front of the music |
| limiter 0.88 | holds the ceiling at −1.2 dBTP |

Nothing else moved: same length, same order, same performances.

| | |
|---|---|
| Length | 6:20 |
| Format | MP3, 192 kbps, 48 kHz stereo, 9.1 MB |
| Loudness | −14.3 LUFS, −1.2 dBFS true peak (was −13.3 LUFS, +2.2 dBTP) |

To use a different voice note, replace the file and point `config.js` at it:

```js
voice: { src: "assets/voice/for-ammu.mp3", … }
```

Until you do, Scene 10 shows a gentle "this part is still being recorded" card instead of a broken
player. There is **no synthetic voice anywhere** — if the file isn't there, the page says so honestly.

On the empty state there is a small **"Preview a recording from this device"** link. It loads a file
from your computer for testing without uploading anything. Once `src` is filled in, that link disappears.

---

## 7b. The film

Scene 11b is a small screening room: a portrait poster, one gold button, and thirty seconds of you two.

- `assets/video/our-film.mp4` — 720×1280, H.264 + AAC, 6.2 MB. Keep it vertical (9:16) and under
  ~20 MB; GitHub Pages has no problem with it, but her mobile data will.
- `assets/video/our-film-poster.jpg` — the still she sees before pressing play.
- Caption, button label and duration live in `config.js` → `film`.
- The video is `preload="none"`, so nothing downloads until she taps. The page stays light.
- Site music pauses when the film starts and returns when it ends.

To use a new cut, replace both files keeping the same names, or point `film.src` and `film.poster`
somewhere else. If you remove `film.src`, the whole scene hides itself rather than showing a broken player.

---

## 8. The lock, and before you share the link

### The lock

The first screen is a private door. She types the word, the door opens, the story begins.

- Set it in `js/config.js` → `lock.password`. Type it exactly as you'll give it to her (spaces and
  capitals matter). While it is still `"CHANGE-ME-BEFORE-DEC-3"`, a small setup warning appears —
  **only on localhost**, never on the live site.
- `lock.hint` is optional. Leave it empty, or put something only she'd understand.
- `lock.enabled: false` removes the door completely.
- Once she unlocks, a refresh keeps her in for that browser session (it re-locks when she closes it).

**An honest caveat.** This is a velvet curtain, not a vault. The page is static, so the photos and the
letter are still inside the files, and a determined person can open developer tools and step around
the door. It stops curiosity, not an attacker. Two ways to make it real, if you want that:

1. **Hide the password itself.** A public repo shows `lock.password` to anyone who reads
   `js/config.js`. Instead, put a SHA-256 hash in `lock.hash` and leave `password` empty. Generate it
   on the live site: open the browser console (F12 → Console) and paste
   ```js
   crypto.subtle.digest('SHA-256', new TextEncoder().encode('your word here'))
     .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2,'0')).join('')))
   ```
   Copy the 64-character result into `lock.hash`. The word is then not stored anywhere.
2. **Make the repo private** and host it on a service with real access control. GitHub Pages on a
   free plan does not serve private repositories; Netlify/Cloudflare/Vercel free tiers can, and
   Netlify's password protection is a paid feature — a private repo plus a host that supports
   private deploys is the simplest honest route.

### Before you share

- **The repository is public.** Photos of her, her name and your letter will be readable by anyone
  who finds the URL. Use a neutral repo name, don't post the link publicly, and add
  `<meta name="robots" content="noindex">` (already included) so search engines stay out.
- **WhatsApp photos carry metadata.** The copies in `assets/photos/` were re-saved without EXIF, so
  location data is gone. If you add new ones yourself, re-save them the same way.
- **Test the link on her phone**, on mobile data, not just your Wi-Fi.
- **Download the page once before the day.** Screenshot or screen-record a run-through, so if the
  host is slow on 3 December you still have something to show her.

---

## 9. Testing checklist

Desktop and phone:

- [ ] The lock: a wrong word shakes and says so; the right word opens the door; the opening lines then play from the start.
- [ ] The lock: after unlocking, a refresh does not ask again (same browser session).
- [ ] Opening screen: lines appear one by one, the button works, music starts.
- [ ] Every dot on the right rail jumps to the right scene.
- [ ] Scene 02: the live counter ticks; the timeline reads correctly.
- [ ] Scene 03: all four portraits load, captions readable.
- [ ] Scene 04: the strip scrolls with a finger / trackpad; every photo opens full-screen; ← → and Esc work.
- [ ] Scene 11b: the poster loads, **WATCH OUR FILM** plays it with sound, the site music pauses, and it ends cleanly.
- [ ] Scene 05: all 21 cards flip; "Turn them all at once" opens and closes them.
- [ ] Scene 06: the letter types itself; "Show the whole letter" completes it instantly.
- [ ] Scene 07: 3–2–1, all 21 flames go out, confetti, message appears; "Light the candles again" restores it.
- [ ] Scene 08: the box opens, the message is readable, no clipping.
- [ ] Scene 09: six balloons pop, six different wishes.
- [ ] Scene 10: play / pause, waveform, seeking by tapping the wave.
- [ ] Scene 11: both counters tick; the birthday switches to the greeting after 3 Dec 2026, 00:00 IST.
- [ ] Final scene: photo, lines, "REPLAY OUR STORY" returns to the opening.

---

## 10. How the time is calculated

All dates use a fixed **+05:30** offset, so the countdown is correct for her even if her phone is set
to another timezone.

- Relationship start: `2024-05-07T00:00:00+05:30`
- Birthday: `2026-12-03T00:00:00+05:30`
- On 3 December 2026 the countdown card replaces itself with **"HAPPY 21ST BIRTHDAY, PRASANTHINI"**.
- Years / months / days are calendar maths, not "divide by 365" — so on her birthday it reads
  **2 years, 6 months and 26 days**, exactly as written on the site.

---

## 11. If something looks wrong

| Symptom | Cause | Fix |
|---|---|---|
| Blank page | a typo in `config.js` | open the browser console (F12); a missing comma is the usual culprit |
| A photo is missing | filename mismatch | filenames are case-sensitive on GitHub Pages — `Memory-01.JPG` ≠ `memory-01.jpg` |
| Music won't start | browser autoplay policy | it must follow her tap; otherwise use the bottom-left note |
| Fonts look plain | offline / blocked Google Fonts | the page still works; it falls back to Georgia and a system cursive |
| Countdown looks wrong | device clock is wrong | the site trusts the device clock; ask her to check "set automatically" |
| Layout too wide on phone | zoomed desktop mode | it's mobile-first; check with a real phone |

---

## 12. One last thing

The site is built so that nothing breaks if a photo is missing or a file isn't there yet.
That means you can share it before it's perfect — and improve it every year.

Happy birthday, Prasanthini. 🎂
