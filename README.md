# Architecture diagram skill

A free skill for Claude Code, Codex, Cursor and other agents that read `SKILL.md` folders. It draws how a project works: boxes in rows, arrows with numbers, and one plain sentence for each number.

![From a photo to the name of the animal: a phone page, an API, storage, a worker and an outside service, joined by 12 numbered arrows](examples/photo-to-name.svg)

The agent read a small sample project and drew this in 32 seconds, from this prompt:

```text
Use the architecture-diagram-svg skill to show how this project works. The question it should answer: what happens between taking a photo and seeing the name of the animal?
```

- **One SVG file.** It stays sharp at any size and shows up in a GitHub README.
- **Only Node 18 or newer.** No browser, no Mermaid, no drawing tool, no API key.
- **Lines go around boxes, never through them.** The script finds the way and swaps parts within a row when fewer lines cross.
- **Easy to change.** The drawing comes from a short JSON file. Edit it, run the script, done.

## Install

```bash
npx skills add jackpan123/architecture-diagram-skill
```

Or copy the folder `skills/architecture-diagram-svg` into `.claude/skills/` (Claude Code) or `.agents/skills/` (Codex) of your project.

## Prompts to copy

Replace the words in [brackets].

```text
Use the architecture-diagram-svg skill to show how this project works. The question it should answer: [question].
```

```text
Use the architecture-diagram-svg skill to draw this: [how your system works].
```

```text
Use the architecture-diagram-svg skill to change docs/[name].json: [what is different now].
```

## Drawn from a description

> Visitors open our shop in the browser, the shop runs on two web servers behind a load balancer, products come from a Postgres database with a Redis cache in front, orders go to Stripe for payment, and Stripe tells our webhook when the money is there. Then a worker sends the receipt through an email service.

![From visiting the shop to the receipt: a browser, a load balancer, web servers, a webhook, a worker, Redis, Postgres, Stripe and an email service, joined by 8 numbered arrows](examples/shop-order.svg)

## Good to know

- Both pictures are first results from Claude Code, unchanged. We have not run the skill in other agents.
- Limits: 5 rows, 4 parts in a row, 12 steps. For more, draw a second diagram that answers another question.
- The agent can misread code. It names the files behind the main arrows, so you can check them.

## The paid one

We also sell [Architecture Diagram](https://skilltryout.com/store/architecture-diagram?utm_source=github) for $4.99, once. It draws wide pictures for slides and posts, in three designs, as PNG and PDF.

## Licence

MIT. Tests: `node --test`.
