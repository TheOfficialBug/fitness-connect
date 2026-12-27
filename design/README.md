Switchback explains a person's body and training using their own numbers. It should feel like a calm, observant friend with good instruments.

## Principles

1. **One answer first.** Every screen opens with a sentence that states the finding, then the number behind it.
2. **You against you.** Compare with the person's own normal. Never rank them against other people.
3. **Touch it to understand it.** Anything drawn can be opened, moved or tried.
4. **Show the working.** Every score can be opened to see what moved it.

## Voice

- Speak to "you". Use everyday words and short sentences.
- Titles state the finding: "Ease off today", not "Readiness".
- Say what to do next. Never blame, and never name an illness.
- Say when data is missing or new. Use a dash, never a zero.
- Sentence case everywhere. No emoji and no exclamation marks.

Good: "Your HRV is low against your usual 68. Go easy today."

Avoid: "Poor recovery! You are at risk."

## Color

Neutral graphite carries the screen, and color only ever means something.

- `ice` means good, ready or chosen. Use it for one main action per screen, with `on-ice` on top.
- `rose` means training load or worth a look. Always add a word, sign or icon.
- `silver` means sleep, or a reading inside the normal range.
- `ride`, `run`, `swim` and `strength` are for charts and dots only.
- Set text in `ink`, and supporting text in `ink-soft`.
- `line` is decorative. Give inputs and quiet buttons an `edge` border.

Night is the first theme and Day is equal to it. The corona keeps a night background in both, because it is made of light.

## Shape

- **The blaze** is the house shape: three corners at `blaze` and the bottom left at `blaze-tight`. Panels, slider thumbs and signal points all use it.
- **The trail** draws a day as a climb.
- **The ribbon** draws a habit as light.

Don't put a panel in a panel. Don't add shadows: surfaces separate by shade. The only glow is `glow-ice`, behind the hero number.

## Type

Lexend for everything, from `fonts/Lexend.woff2` (open license, in `fonts/OFL.txt`). It was designed for easy reading, and its wide numerals hold up at large sizes.

- `number-hero` once per screen, `number` inside panels.
- `title` for the finding, `talk` for insights, `heading` for panels.
- `body` for the rest, and `label` for the smallest text. Never go below 14px.
- Use tabular numerals for anything that changes.

## Layout

- Space with the steps: `step-3` inside a panel, `step-4` as its padding, `step-5` between panels, `step-6` between sections.
- Put the answer at the top and the controls within thumb reach on phones.
- Controls are at least 44px tall.
- Charts label their lines directly and shade the person's normal range in `raised`.

## Motion

Motion answers the person or shows a change. Legs fill, points travel and numbers count to their new value, in 0.7 seconds or less.

The corona and the faint dust above the mountain are the only things that move by themselves. Cards lean towards the mouse, main buttons ripple like liquid and headlines rise once, all adapted from [Scrolltide Components](https://github.com/scrolltide/components-skill) (MIT).

The navigation pill stretches towards the next tab and can be dragged. New screens slide in from the side you're heading to. The body age rolls on 3D drums. Its light sweep, the dock effect and the beam around an important card are adapted from [Magic UI](https://github.com/magicuidesign/magicui) (MIT).

## Glass

Use glass only where something moves underneath: the header, the phone navigation, sheets, dialogs and the body age insights. It is always tinted enough for `ink` and `ink-soft` to stay readable, and falls back to `surface`.

## The month

Each week is a mountain range and each day a peak. Height is training load, the snowcap is the sport, and a dashed outline is a plan. Drag across days to add them up.

Above it, a sky follows the person rather than the planet: the sun rises when they woke and the moon when they went to bed. The moon shows its real phase. Moving to another day plays the sunset, night and sunrise in between. When someone prefers reduced motion, everything appears where it ends up.

## Future and evidence

Use these patterns when a screen looks ahead or tests an idea.

- **Looking ahead.** Draw one solid `ice` path inside a faint band for how far it could miss. Label real-life thresholds on the chart itself, and say it is an average, not a forecast about this person.
- **Testing a habit.** Show the plan as a small calendar. Keep results hidden until the end. State the verdict in words first, then every day as a dot, then the figures.
- **A page for someone else.** A summary meant to be handed over opens with one verdict and the rules that fired. It prints on white with black ink, on one A4 sheet where the data allows.
- **Long screens.** Offer a row of jump pills above the finding.

## Icons and logo

Icons are 24px outlines with a 2px rounded stroke. Alert shapes are solid: triangle for important, diamond for watch, circle for note. The mark is a trail that switches back three times, drawn in one stroke in `ice`.
