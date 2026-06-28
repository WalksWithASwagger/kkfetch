```text
                ▀▀    ▀▀
██╗  ██╗██████╗ ██╗   ██╗ ██████╗
██║ ██╔╝██╔══██╗██║   ██║██╔════╝
█████╔╝ ██████╔╝██║   ██║██║  ███╗
██╔═██╗ ██╔══██╗██║   ██║██║   ██║
██║  ██╗██║  ██║╚██████╔╝╚██████╔╝
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝  ╚═════╝
```

# kkfetch

`neofetch, but it's Kris Krüg`

A one-command identity card for the terminal. Two skins, one mark: terminal-punk
by default, solarpunk cascadia behind a flag. The ü is not optional.

## run it

```bash
npx kkfetch              # terminal-punk
npx kkfetch --cascadia   # solarpunk skin
npx kkfetch --json       # the facts, for piping
npx kkfetch --no-color   # plain text
```

No install, no dependencies, no telemetry. Zero-dep Node, colored with raw ANSI
to the BC + AI house palette (ink, paper, signal, wildcard).

## why this exists

Most GitHub profiles read like a résumé that lost a fight with a badge generator.
This is the opposite: a card that sounds like a person, prints in your own shell,
and doubles as the header of every repo I ship. It's also the reference build for
my house style. If you want one of your own, fork it and swap `lib/data.js`.

## these repos run on agents

Built to be operated by humans and machines. See `AGENTS.md` and `llms.txt`.

---
> the only real shit happens in meatspace. everything else we can generate.

made by Kris Krüg · [@WalksWithASwagger](https://github.com/WalksWithASwagger) · [kriskrug.co](https://kriskrug.co)
