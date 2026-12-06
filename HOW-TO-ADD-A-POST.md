# How to add a new project to sofiavaso.com

The site is plain files now, so there's no WordPress, no login, and nothing to update.
**Each project is one folder** holding everything about it:

```
planets/
  index.html     ← the page: name, videos and credits (search it for "EDIT HERE")
  cover.jpg      ← the wide strip at the top (also the thumbnail on the category page)
  1.jpg          ← photos, shown in this order
  2.jpg
  3.jpg
  ...
```

The photos appear on the page automatically: `1.jpg`, `2.jpg`, `3.jpg`, … in number order.
There's no HTML to write for them.

## Adding a project

1. **Copy the `_new-project` folder** and rename the copy, for example to `my-new-film`.
   Use lowercase letters and dashes only, because the folder name becomes the address
   (`sofiavaso.com/my-new-film/`).
2. **Add the photos to that folder:**
   - `cover.jpg`: the image for the wide strip at the top.
   - `1.jpg`, `2.jpg`, `3.jpg` … : the photos, in the order they should appear.
   - The names must end in lowercase **`.jpg`** (not `.JPG`, `.jpeg` or `.png`).
   - Make them small first: about 2000px wide and under about 500 KB each.
3. **Open `index.html`** in any text editor (Notepad works), press **Ctrl+F** and search for
   **`EDIT HERE`**. Everything to change is in that one block, which ends at `END OF EDITING`.
   It has four labelled parts, and each one explains itself:

   ```html
   <!-- ==== NAME ==== -->
   <div class="project-name">My New Film</div>           ← the project name

   <!-- ==== VIDEOS ==== -->
   <div class="project-videos">
   https://www.youtube.com/watch?v=awO26V5_umE              ← YouTube links, one per line
   </div>                                                   (leave empty if there are none)

   <!-- ==== PHOTOS ==== -->
   <div class="project-photos"></div>                    ← leave as is: 1.jpg, 2.jpg … appear here

   <!-- ==== TEXT ==== -->
   <p class="wp-block-paragraph">Director: Someone</p>   ← one line of credits each
   <p class="wp-block-paragraph">DOP: Someone</p>
   ```

   - **Name:** change the words between `>` and `<`.
   - **Videos:** paste the link exactly as it appears in the browser's address bar on YouTube.
     Short `youtu.be/…` links from the *Share* button and Vimeo links work too.
   - **Text:** change the words between `<p class="wp-block-paragraph">` and `</p>`.
     To add a line, copy a whole line; to remove one, delete the whole line.
4. **Add the project to its category page.** (We'll make this simpler too.) In `category/film/index.html`
   (or `tvc` / `interior-architecture`), copy one whole `<article …> … </article>` block, paste it at
   the top of the list, and in the copy change `planets` (or whichever project it was) to the new
   folder name in the two links and the image, and the title text.
5. **Check it** (see "Previewing locally"), then **upload**: commit and push to GitHub.
   The site updates in about a minute.

### Changing an existing project

- **Add a photo:** drop in the next number (e.g. `11.jpg`).
- **Reorder:** rename the files.
- **Remove one:** delete it. Renumbering isn't strictly needed, because small gaps are skipped.
- **Change the strip:** replace `cover.jpg`.

### Optional extras

- **Small photos**, centred, like the interior architecture pages: in the PHOTOS part, write
  `<div class="project-photos" data-size="small"></div>`.
- **Text above the photos**, like the interior architecture pages: move the whole TEXT part
  (its label and its lines) above the PHOTOS part.
- **An older, squarer video** (4:3 instead of widescreen): add ` 4:3` after its link, e.g.
  `https://www.youtube.com/watch?v=EDicCJP19I8 4:3`.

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
fill in the name and credits, and add the card to the category page.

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
