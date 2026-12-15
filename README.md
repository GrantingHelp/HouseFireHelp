# House Fire Help Network

Website for housefirehelp.org. Plain HTML, CSS and JavaScript, with no build step.

## Status

This branch is a **test version**. It is not ready to publish: the guidance is sample content that has not been reviewed, and the legal setup is not finished. The live site stays on the coming-soon page until then.

## Pages

| Page | File |
| --- | --- |
| Home: mission, the two ways in, 911 notice | `index.html` |
| I was in a fire: time tabs, situation choices, steps | `help/index.html` |
| I know someone who was | `help/supporting/index.html` |
| About: why, goals, how to get involved | `about/index.html` |

Every page has a "Get help now" button in the header, so the guidance is never more than one tap away.

## Editing the guidance

All steps, stages, situation choices, local contacts, sources, the review date and the feedback form link are in **`assets/js/content.js`**. The comments at the top of that file explain each field. You don't need to change any other file to edit the guidance.

- Local numbers such as `{redCross}` come from `LOCAL`. To serve another area later, give it its own `LOCAL` values and keep the same steps.
- Set `lastReviewed` to a date, such as `'2027-03-01'`, once the content has been reviewed.
- Paste the Google Form share link into `feedbackFormUrl`.

## Look and feel

Colors, type, spacing and components follow the House Fire Help Network brand kit and live in `assets/css/site.css`. Logos are in `assets/img`. The Inter font is in `assets/fonts`, under the SIL Open Font License (`OFL.txt`).

## Before launch

- [ ] Content reviewed; `lastReviewed` set; remove the "Not reviewed yet" notices in `help/index.html` and `help/supporting/index.html`.
- [ ] Real local numbers in `LOCAL` (no `[BRACKETS]` left).
- [ ] Google Form created and linked in `feedbackFormUrl`.
- [ ] Contact email added on the About page (replace `[CONTACT EMAIL]`).
- [ ] Founders' story added on the About page (replace the "Draft" notice).
- [ ] Remove the "Test version" banner and the `noindex` line from every page.
- [ ] Legal milestones reached (see the getting-started guide); no donation or 501(c)(3) wording until then.
