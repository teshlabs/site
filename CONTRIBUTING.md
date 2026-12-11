# Contributing

These rules apply to every change in this repository.

## Writing

- All site copy is written by the owner. Wherever text is needed, use the `Todo` component (or a line starting with `TODO:` inside a content file) so the gap is visible on the page. Never fill a gap with invented or placeholder text that reads as real.
- Run `npm run todos` to list what is still unwritten.
- Pages do not ship a meta description until one has been written. The layout accepts an optional `description` prop; leave it unset until then.
- The owner is described as the founder of Tesh Labs, in the third person. Never CEO, never engineer.

## Code

- Inline comments explain why something is done, not just what it does. If the reason is not obvious from the code, say it.
- No emojis anywhere: code, comments, content, commit messages or pull requests.
- Plain CSS with custom properties from `src/styles/tokens.css`. No CSS framework, no UI library, no icon library.
- Spacing comes from the 8px scale tokens (`--s-1`, `--s-2`, ...). Do not introduce one-off pixel values for margins, padding or gaps.
- The accent colour is for live or interactive states only (hover, focus, selection). It is never decoration.
- Audio demos will arrive later as their own components. Do not add placeholders or stubs for them in the meantime.

## Design rules

Do not add any of the following:

- gradients or gradient text
- blur or frosted-glass panels
- purple, indigo or blue tech palettes, or glow effects
- a centred hero with a subtitle and two buttons
- three-column icon feature cards
- rounded cards with drop shadows (use 1px hairline rules instead)
- scroll-triggered fade-ins or other ambient motion; transitions are fast and only on interaction
- testimonial blocks or "get started" buttons
- marketing filler words in copy

## Git

- Every commit is authored by the repository owner, using their own name and email. Check with `git config user.name` and `git config user.email` before committing.
- Commit messages are plain and descriptive, with no trailer lines of any kind and no tool or session attribution.
- Keep commits small and focused: one idea per commit.
- Pull request titles are plain descriptions. Pull request descriptions explain what changed and why, in plain terms, with the same no-attribution rule.

## Before opening a pull request

1. `npm run build` completes with no errors.
2. `npm run check` reports no errors.
3. `git log --format="%an <%ae>%n%b"` shows only the owner's name and email and nothing in the body.
4. The design rules above still hold in the CSS and markup.
