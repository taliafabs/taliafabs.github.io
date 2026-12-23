# Personal website

Source for my academic website: about, interests, undergraduate research, course projects and CV.

## This site was made almost entirely by AI

**Claude Code, Anthropic's AI coding tool, running Claude Opus 5.6, wrote all of
the code, designed the layout, made Figure 1 and drafted nearly all of the text
on this website.** I did not write the HTML, CSS or
JavaScript. My part was deciding what the site should include, giving Claude
the material, reviewing previews and telling it what to change.

### Who made what

| Part | Who made it |
|---|---|
| All HTML, CSS and JavaScript | Claude |
| Layout, colours and typography | Claude, revised after my feedback |
| Rest of the About and Interests text | Drafted by Claude from my CV, my GitHub repos, background material I provided and what I told it |
| Research and course project details, what I am doing on my gap year, "being bossed around by my red miniature poodle", and most of the footer note | My wording |
| Figure 1, the interactive poodle example | Claude: the idea, the drawing and the code. I did not ask for it specifically, and it is not my research. |
| Headshot | My photo, cropped by Claude |
| CV | My document. Claude made `cv.png`, the picture of it shown on the page. |
| Reports and slides | Made before this site. The PDFs are unchanged copies. AI use in those projects is disclosed in their own repositories. |
| This README and `EDITING.md` | Written by Claude at my request |

### Inspiration

- **My Claude prompting and usage** were inspired by
  Prof. [Josh Speagle](https://joshspeagle.com/)'s talk on October 27, 2026, in
  the University of Toronto [Brown Bag Seminar](https://bbseminar.utstat.utoronto.ca/)
  series: "AI crash course? (Follow-up to Rohan)".
- **The design** follows common conventions for faculty pages. Claude did not
  copy a particular website.

Commits made by Claude carry a `Co-Authored-By: Claude` line.

## Structure

```
├── index.html             # all the text on the site: edit this one
├── EDITING.md             # how to edit it, with blocks to copy
├── style.css              # design
├── figure.js              # Figure 1
├── menu.js                # highlights the current section in the menu
├── robots.txt             # asks search engines to skip the PDFs and images
├── headshot.jpg
├── cv.png                 # picture of the CV shown on the page
├── Talia-Fabregas-CV.pdf
└── reports/               # project reports and slides
```

There is no build step. To preview the site, open `index.html` in a browser.

## Updating

I can edit the text myself, and Claude helps maintain the site.
[`EDITING.md`](EDITING.md) covers changing text, adding projects and sections,
replacing the CV, and what to change when I start grad school.

**For Claude:** pull the latest version first, and keep any text I wrote or
edited unless I ask for a change. Keep the disclosure above accurate, and name
any new Claude model here and in the footer.
