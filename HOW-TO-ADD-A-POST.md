# How to add a new project to sofiavaso.com

The site is plain files now, so there's no WordPress, no login, and nothing to update.
**Each project is one folder** holding everything about it:

```
planets/
  page.txt       ← the words: name, credits, video links (a plain text file)
  cover.jpg      ← the wide strip at the top (also the thumbnail on the category page)
  1.jpg          ← photos, shown in this order
  2.jpg
  3.jpg
  ...
  index.html     ← the page itself: never needs editing
```

and each category page has a list of its projects in `category/<name>/projects.txt`.

There's no HTML to write. The page reads `page.txt` and shows `1.jpg`, `2.jpg`, `3.jpg`, …
in number order by itself.

## page.txt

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

## Adding a project

1. **Copy the `_new-project` folder** and rename the copy, for example to `my-new-film`.
   Use lowercase letters and dashes only, because the folder name becomes the address
   (`sofiavaso.com/my-new-film/`).
2. **Add the photos to that folder:**
   - `cover.jpg`: the image for the wide strip at the top.
   - `1.jpg`, `2.jpg`, `3.jpg` … : the photos, in the order they should appear.
   - The names must end in lowercase **`.jpg`** (not `.JPG`, `.jpeg` or `.png`).
   - Make them small first: about 2000px wide and under about 500 KB each.
3. **Edit `page.txt`**: the name, the credits and any video links.
4. **Add it to its category page:** open `category/film/projects.txt` (or `tvc` /
   `interior-architecture`) and write the folder name on a new line, e.g. `my-new-film`.
   The top line is the first tile, so put it at the top to show it first.
5. **Check it** (see "Previewing locally"), then **upload**: commit and push to GitHub.
   The site updates in about a minute.

### Changing an existing project

- **Change the words or videos:** edit its `page.txt`.
- **Add a photo:** drop in the next number (e.g. `11.jpg`).
- **Reorder:** rename the files.
- **Remove one:** delete it. Renumbering isn't strictly needed, because small gaps are skipped.
- **Change the strip:** replace `cover.jpg` (it's also the tile on the category page).

### Category pages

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
listing it in both.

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

## Editing the bio

The bio text is a plain text file: **`bio/bio.txt`**. Open it in Notepad, edit, save, and upload.
There's no HTML in it. The rules are written at the top of the file:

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

## The easy way: ask Claude

Open the site folder in Claude Code and say something like:

> Add a new film project called "My New Film". The photos are in `C:\Users\…\new-film-photos`.
> Use `first-still.jpg` as the cover. The credits are: Director: …, Writer: …,
> Production Designer: Sofia Vaso … Add it to the top of the film category page.

Claude will copy `_new-project`, resize and rename the photos to `cover.jpg`, `1.jpg`, `2.jpg` …,
write `page.txt`, and add the card to the category page.

## Previewing locally

Links point to folders and the photos load through a small script, so double-clicking
`index.html` won't show the page properly. Run a tiny local server from the site folder instead:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Contact form (Formspree)

The contact page sends messages through [Formspree](https://formspree.io), a free service
(50 messages a month on the free plan) that forwards each message to an email address.

One-time setup:
1. Sign up at https://formspree.io with the email address that should receive the messages.
2. Click **New form**, name it "sofiavaso.com", and copy the form's ID (the part after
   `https://formspree.io/f/`, e.g. `xyzabcde`).
3. Open `contact/index.html`, find `https://formspree.io/f/YOUR_FORM_ID`, and replace
   `YOUR_FORM_ID` with that ID.
4. Publish the site, then send yourself a test message from the live contact page.
   Formspree asks you to confirm the first one by email.

Visitors see "Thank you, your message has been sent." under the button, and the message
arrives by email with the visitor's address as the reply-to.

## Hosting on GitHub Pages

1. Create a GitHub repository and push this folder to it.
2. In the repository, open **Settings → Pages**, set the source to the `main` branch and the `/ (root)` folder.
3. The `CNAME` file already contains `sofiavaso.com`. At the domain registrar, point the domain at GitHub Pages:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www`: `<your-github-username>.github.io`
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate is ready.
