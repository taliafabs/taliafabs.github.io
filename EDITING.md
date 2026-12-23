# Editing this website

All the text is in **`index.html`**. The design is in `style.css`, and you can
leave that alone. Nothing needs to be built or installed.

## Change some text

1. Open `index.html` on GitHub and click the pencil icon.
2. Find the section by its label, such as `ABOUT` or `PROJECTS`.
3. Change the words between the tags, for example between `<p>` and `</p>`.
   Leave the tags themselves in place.
4. Click **Commit changes**.

To see the result first, download the repo, open `index.html` in a browser, and
refresh the page after each change.

Each paragraph needs its own `<p>` and `</p>`. A link looks like this:

```html
<a href="https://example.com">words to click</a>
```

Write `&amp;` for &, and `&lt;` for <.

## Add a project, paper or talk

Copy this block into a section and fill it in. Newest goes first. Delete any
line you don't need.

```html
<div class="item">
<h3>Title</h3>
<p class="meta">Who with, where, year</p>
<p>One sentence about it.</p>
<div class="links">
  <a href="reports/file-name.pdf" target="_blank">PDF</a>
  <a href="https://github.com/taliafabs/repo-name">Code</a>
</div>
</div>
```

Upload PDFs to the `reports/` folder first.

## Add a section

For example: Education, Publications, Talks, Teaching, Writing or News.

1. Copy this between two other sections in `index.html`:

```html
<section id="education">
<h2>Education</h2>

<div class="item">
<h3>Degree, field</h3>
<p class="meta">University, start year to end year</p>
<p>Supervisor, thesis topic or anything else worth saying.</p>
</div>

</section>
```

2. Add a matching line to the menu. The word after `#` must be the same as the
   section's `id`:

```html
  <a href="#education">Education</a>
```

## When I start grad school

- [ ] **Header:** update the line under my name.
- [ ] **About:** replace the gap year and MSc applicant sentence.
- [ ] **Education:** add the section above, with the new degree first and my B.Sc. below it.
- [ ] **Interests:** expand it.
- [ ] **Research:** once I have graduate research, rename "Undergraduate Research" to "Research" and add the new work at the top.
- [ ] **CV:** replace the PDF and its picture (see below).
- [ ] **Email:** change it in the header if I get a new one.
- [ ] **Description:** update the `description` line near the top of `index.html`, which search engines show.
- [ ] **Footer:** update the date.

## Replace the CV

1. Upload the new PDF as `Talia-Fabregas-CV.pdf`.
2. Replace `cv.png`, the picture of it on the page. Ask Claude, or run:

```
pdftoppm -r 170 -png -singlefile Talia-Fabregas-CV.pdf cv
```

The picture shows one page. If the CV gets longer, ask Claude to add the others.

## Search engines

The site currently asks search engines not to list it. To let them list it,
delete the `robots` line near the top of `index.html` and delete `robots.txt`.

## Keep the AI disclosure accurate

The footer says that Claude drafted the text. Once I write parts myself, change
that sentence to say so, for example:

> ...made Figure 1, and drafted some of the text. I wrote the About and Research sections myself.

Also update the "Who made what" table in `README.md`.
