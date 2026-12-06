# How to add a new project to sofiavaso.com

The site is plain HTML files now, so there's no WordPress, no login, and nothing to update.
Every page is a folder with an `index.html` inside it:

```
index.html                    ← homepage (the slideshow)
bio/index.html
contact/index.html
category/film/index.html      ← the "film" grid
category/tvc/index.html       ← the "tvc / other" grid
category/interior-architecture/index.html
planets/index.html            ← one project = one folder
bella/index.html
...
wp-content/uploads/…          ← all the images
```

## The easy way: ask Claude

Open this folder in Claude Code (or upload the files) and say something like:

> Add a new film project called "My New Film". Copy the `planets` folder as a template.
> The images are in `new-images/` (put them in `wp-content/uploads/2027/`).
> The credits are: Director: …, Writer: …, Production Designer: Sofia Vaso …
> Use the first image as the thumbnail and add it to the top of the film category page.

Claude will:
1. Copy `planets/` to a new folder such as `my-new-film/`.
2. Change the `<title>`, the canonical link, the cover image, the images, and the credit text.
3. Shrink the images (keep them under about 2000px wide and under 500 KB).
4. Add a card for it at the top of `category/film/index.html` (or `tvc` / `interior-architecture`).
5. Optionally, add a slide to the homepage slideshow in `index.html`.

## Doing it by hand

1. **Copy a folder.** Copy the `planets` folder and rename it, for example to `my-new-film`.
   Use lowercase letters and dashes only, because the folder name becomes the address
   (`sofiavaso.com/my-new-film/`).
2. **Add images.** Put the photos in `wp-content/uploads/2027/` (any folder works).
   Make them small first: about 2000px wide and saved as JPG.
3. **Edit `my-new-film/index.html`** in any text editor:
   - `<title>Planets &#8211; sofia vaso</title>`: change the name.
   - `<link rel="canonical" href="https://sofiavaso.com/planets/" />`: change it to the new address.
   - `<div class="nv-post-cover" style="background-image:url(../wp-content/uploads/…)">`: the wide strip at the top.
     Point it at one of the new photos; it is cropped to a strip automatically.
   - `<h1 class="title entry-title">Planets</h1>` (right after the strip): change the name.
   - Everything between `<div class="nv-content-wrap entry-content">` and the next `</div>`
     is the project itself: replace the old pictures and credits with the new ones.
   - Each picture is one line:
     ```html
     <figure class="wp-block-image size-large"><img src="../wp-content/uploads/2027/photo1.jpg" alt="" /></figure>
     ```
     Add, remove or reorder these lines.
   - Each credit line looks like this:
     ```html
     <p class="wp-block-paragraph">Director: Someone</p>
     ```
4. **Add a card to the category page.** In `category/film/index.html`, copy one whole
   `<article …> … </article>` block, paste it at the top of the list, then change the two
   `href="../../planets/"` links, the `title="…"`, the `src` of the image, and the title text.
   Give the card's `id="post-…"` any number not used elsewhere on that page (e.g. `post-2027`).
   The thumbnail is cropped automatically to the same 3:2 frame as the others, centred on
   the middle of the image (set in `site.css`), so any photo shape works.
5. **Check it.** Open the folder with a local server (see below) and click through.
6. **Upload.** Commit and push to GitHub. The site updates in about a minute.

## Previewing locally

Links point to folders (`../planets/`), so double-clicking an HTML file will not navigate properly.
Run a tiny local server from this folder instead:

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
