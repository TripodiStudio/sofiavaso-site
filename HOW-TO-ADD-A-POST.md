# How to update sofiavaso.com

The site is plain files now, so there's no WordPress, no login, and nothing to update.
Everything she changes is either **a photo** or **a plain text file** (`.txt`) that opens in
Notepad. There's no HTML to write.

**Contents**
1. [What's where](#whats-where)
2. [Publishing a change (uploading to GitHub)](#publishing-a-change)
3. [Adding a project](#adding-a-project)
4. [Changing, hiding or deleting a project](#changing-hiding-or-deleting-a-project)
5. [Category pages](#category-pages)
6. [Home page slideshow](#home-page-slideshow)
7. [Bio](#bio)
8. [Preparing photos](#preparing-photos)
9. [Menu, footer, contact page and other rare changes](#menu-footer-contact-page-and-other-rare-changes)
10. [The easy way: ask Claude](#the-easy-way-ask-claude)
11. [Contact form (Formspree), one-time setup](#contact-form-formspree)
12. [Domain and hosting](#domain-and-hosting)

---

## What's where

```
sofiavaso-site/
  slideshow.txt                       ← the home page slideshow
  bio/bio.txt, bio/photo.jpg          ← the bio page
  category/film/projects.txt          ← the tiles on the Film page
  category/tvc/projects.txt           ← … TVC / Other
  category/interior-architecture/projects.txt
  _new-project/                       ← the blank project to copy

  planets/                            ← one folder per project:
    page.txt                          ←   name, credits, video links
    cover.jpg                         ←   wide strip at the top + the category tile
    1.jpg, 2.jpg, 3.jpg …             ←   the photos, in number order
    slide.jpg                         ←   (optional) a picture made just for the slideshow
    index.html                        ←   the page itself: never needs editing
```

**Leave these alone:** every `index.html`, the `.js` and `.css` files, and the
`wp-content` and `wp-includes` folders (they hold the site's look and fonts).

---

## Publishing a change

The site lives in a GitHub repository (github.com/TripodiStudio/sofiavaso-site). Whatever is
in it is what's online: change a file there, and the site updates about a minute later.

**Small text changes, from the browser (nothing to install).**
On the repository page, click through to the file (e.g. `bio` → `bio.txt`), click the
**pencil** icon, make the change, and click **Commit changes**.

**Adding photos from the browser.** Open the project's folder on GitHub, click
**Add file → Upload files**, drag the photos in, and click **Commit changes**. A whole new
project folder can be dragged in the same way from the main page of the repository.

**Bigger changes: GitHub Desktop (recommended for a new project).**
1. Once: install [GitHub Desktop](https://desktop.github.com), sign in, and choose
   **File → Clone repository** → `sofiavaso-site`. That puts a copy of the whole site in a
   folder on her computer (e.g. `Documents\GitHub\sofiavaso-site`).
2. Each time: work in that folder with Explorer and Notepad as usual.
3. In GitHub Desktop, the changed files are listed. Write a few words in **Summary**
   (e.g. "New film: My New Film"), click **Commit to main**, then **Push origin**.

If she works on more than one computer, or also edits in the browser, click **Fetch origin**
(then **Pull**) in GitHub Desktop before starting, so the copy on her computer is up to date.

Changes show online in about a minute. If an old version still appears, reload with
**Ctrl+F5**.

---

## Adding a project

1. **Copy the `_new-project` folder** and rename the copy, for example to `my-new-film`.
   Use lowercase letters and dashes only, because the folder name becomes the address
   (`sofiavaso.com/my-new-film/`).
2. **Add the photos to that folder** (see [Preparing photos](#preparing-photos)):
   - `cover.jpg`: the wide strip at the top, also the tile on the category page.
   - `1.jpg`, `2.jpg`, `3.jpg` … : the photos, in the order they should appear.
3. **Edit `page.txt`** (below): the name, the credits and any video links.
4. **Add it to its category page:** open `category/film/projects.txt` (or `tvc` /
   `interior-architecture`) and write the folder name on a new line, e.g. `my-new-film`.
   The top line is the first tile.
5. Optional: **put it in the slideshow** (see [Home page slideshow](#home-page-slideshow)).
6. **Publish** (see [Publishing a change](#publishing-a-change)) and look at the page online.

### page.txt

Open it in Notepad. It looks like this (Planets):

```
Name: Planets

[photos]

Planets
Director: Fili Olsefski
Writer: Andreas Vakalios
DOP: Fili Olsefski
```

Each line does one thing, and **the order of the lines is the order on the page**:

| Line                                    | Shows                                               |
|-----------------------------------------|-----------------------------------------------------|
| `Name: Planets`                         | the project name, on the strip and in the browser tab |
| `Director: Fili Olsefski`               | one line of text                                    |
| an empty line                           | a gap between two lines of text                     |
| `## Some heading`                       | a heading (as on the interior architecture pages)   |
| `**words**` / `*words*`                 | **bold** / *italic*                                 |
| `https://www.youtube.com/watch?v=…`     | the video, at that spot                             |
| `[photos]`                              | the photos 1.jpg, 2.jpg … (at the end if left out)  |
| `[small photos]`                        | the photos, small and centred (interior architecture) |
| `// a note`                             | nothing: notes for her                              |

So a video can go above the photos, below them, or between two lines of credits: just put
its link on that line. Paste the link exactly as it appears in YouTube's address bar;
short `youtu.be/…` links from the *Share* button and Vimeo links work too. For an older,
squarer video add ` 4:3` after the link: `https://www.youtube.com/watch?v=EDicCJP19I8 4:3`.

The same rules are written at the top of every `page.txt`.

---

## Changing, hiding or deleting a project

- **Change the words or videos:** edit its `page.txt`.
- **Add a photo:** drop in the next number (e.g. `11.jpg`).
- **Reorder photos:** rename the files.
- **Remove a photo:** delete it. Renumbering isn't strictly needed, because small gaps are skipped.
- **Change the strip and tile picture:** replace `cover.jpg`.
- **Hide a project** (e.g. while it's not finished): leave it out of the category lists and
  `slideshow.txt`. Nobody will find it, though its address still works for anyone who has it,
  which is handy for showing it to someone first.
- **Delete a project:** remove its line from the category list(s) and from `slideshow.txt`,
  then delete its folder.
- **Rename a project's address** (the folder name): rename the folder and change the name in the
  category list(s) and `slideshow.txt` too. Links that people saved to the old address stop
  working, so it's best avoided. To change only the name shown on the site, edit `Name:` in
  `page.txt` instead.

---

## Category pages

The tiles on Film, TVC / Other and Interior Architecture come from a plain list in each
category's folder, e.g. `category/film/projects.txt`:

```
last-tropics
bella
planets
...
```

One project folder per line, in the order of the tiles. Each tile shows that folder's
`cover.jpg` and the `Name:` from its `page.txt`. To **reorder**, move lines; to **hide** a
project, delete its line (the project folder stays). A project can be in two categories by
listing it in both. A misspelled folder name is simply skipped.

---

## Home page slideshow

The slideshow is a plain list too: **`slideshow.txt`**, in the main site folder.
One photo per line, in the order they appear, written as the project folder and the photo:

```
last-tropics/3.jpg
bella/3.jpg
planets/5.jpg
```

- Clicking a slide opens that project.
- Any photo of a project works: `cover.jpg`, `1.jpg`, `2.jpg` … To use a picture made just for
  the slideshow (say, cropped wider), put it in the project's folder as `slide.jpg` (or
  `slide2.jpg` …) and list it: `mauve/slide.jpg`. Names that aren't numbers don't show on the
  project page.
- **Reorder:** move lines. **Remove:** delete the line. A line whose photo doesn't exist is skipped.
- Wide photos look best; taller ones are shown whole, so the page grows a little while they're on.

---

## Bio

The bio text is a plain text file: **`bio/bio.txt`**. The rules are written at the top of the file:

```
Sofia Vaso is a production designer, costume designer ...     ← a normal line
                                                                ← empty line = a gap
**Education**                                                   ← **bold**
- *Visual Arts, IADE Creative University of Lisbon, 2013*      ← "- " = bullet, *italic*
```

- Each line in the file is one centred line on the page.
- `**two stars**` around words make them bold, `*one star*` italic. They can be mixed:
  `- Awarded by the DISFF for **best Production Design** on the film “Last Tropics”`.
- Lines starting with `//` are notes for her and don't show on the site.
- The photo is `bio/photo.jpg`: replace that file to change it.

---

## Preparing photos

- **Format and name:** JPG, named exactly `cover.jpg`, `1.jpg`, `2.jpg` … in lowercase.
  Not `.JPG`, `.jpeg` or `.png`.
- **See the real file names:** Windows hides the ending by default, so `1.jpg` can secretly be
  `1.jpg.jpg` or `1.png`. In Explorer, choose **View → Show → File name extensions** once.
- **Size:** about **2000 px wide** and **under about 500 KB** each, so pages load fast.
  Straight from a camera, photos are usually 5–10 MB.
- **How to shrink them (free):**
  - Windows **Photos** app: open the photo → **…** → **Resize image** → set the width to 2000.
    Save as JPG.
  - Or [squoosh.app](https://squoosh.app) in the browser: drop in a photo, choose
    **MozJPEG**, set the width to 2000 and the quality to about 80, and download.
  - Many photos at once: Microsoft **PowerToys → Image Resizer** (right-click → Resize).
- **cover.jpg** is shown as a wide strip and as a 3:2 tile, cropped around the centre, so pick
  a picture whose subject is in the middle.

---

## Menu, footer, contact page and other rare changes

These are written into the pages themselves (the menu is repeated in every page), so they
can't be changed from a text file. They change very rarely: **ask Claude** (below), e.g.:

- "Add a menu item *Theatre* with its own category page, like Film."
- "Rename the menu item *tvc / other* to *commercials*."
- "Change the footer text to …"
- "Change the subtitle under *sofia vaso* to …"
- "Change the text on the contact page."

---

## The easy way: ask Claude

Open the site folder (the GitHub Desktop copy) in Claude Code and say something like:

> Add a new film project called "My New Film". The photos are in `C:\Users\…\new-film-photos`.
> Use `first-still.jpg` as the cover. The credits are: Director: …, Writer: …,
> Production Designer: Sofia Vaso … Put it first on the Film page and add one photo to the slideshow.

Claude will copy `_new-project`, resize and rename the photos to `cover.jpg`, `1.jpg`, `2.jpg` …,
write `page.txt`, add it to the category list and the slideshow, and can publish it too.

### Previewing before publishing (optional)

Double-clicking an `index.html` won't show the page properly, because the pages read their
text files through the browser. To see the site on her own computer before publishing,
run a tiny local server from the site folder (needs Python, or ask Claude to do it):

```
python -m http.server 8000
```

Then open http://localhost:8000. Usually it's simpler to publish and look online: a mistake
can be fixed the same way a minute later.

---

## Contact form (Formspree)

The contact page sends messages through [Formspree](https://formspree.io), a free service
(50 messages a month on the free plan) that forwards each message to an email address.

One-time setup:
1. Sign up at https://formspree.io with the email address that should receive the messages.
2. Click **New form**, name it "sofiavaso.com", and copy the form's ID (the part after
   `https://formspree.io/f/`, e.g. `xyzabcde`).
3. Open `contact/index.html`, find `https://formspree.io/f/` followed by the old ID, and replace
   the old ID with the new one. (Done: the current form is `xkjbnzzz`. This is only needed
   if the form is ever moved to another Formspree account.)
4. Publish the site, then send yourself a test message from the live contact page.
   Formspree asks you to confirm the first one by email.

Visitors see "Thank you, your message has been sent." under the button, and the message
arrives by email with the visitor's address as the reply-to.

---

## Domain and hosting

The site is hosted free on GitHub Pages, from the `main` branch, `/ (root)` folder
(repository **Settings → Pages**). Until the domain is switched, it's at
https://tripodistudio.github.io/sofiavaso-site/.

To serve it at sofiavaso.com (once):
1. Add a file named `CNAME` (no ending) to the main site folder, containing just `sofiavaso.com`.
2. At the domain registrar, set the records:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www`: `tripodistudio.github.io`
3. In **Settings → Pages**, tick **Enforce HTTPS** once the certificate is ready
   (it can take up to a day).

The domain itself is still paid for at the registrar each year, as before; the old
WordPress hosting can be cancelled once the new site is live.
