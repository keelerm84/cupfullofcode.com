+++
title = "No patience for rough edges"
date = 2026-12-28T23:02:22-05:00
description = "Small annoyances are now worth fixing right away. Mostly."
tags = ["tmux", "emacs", "dotfiles", "agents"]
draft = true
+++

I used to sharpen the saw only when something got really annoying. A fix could
cost an evening of man pages, so the small annoyances stayed.

Now I hand them to a coding agent, and describing the annoyance is most of the
work. The threshold has dropped to "I noticed it".<!--more-->

## Three rough edges

### A warning in the prompt

This line went into my [Starship](https://starship.rs) config in
[May 2021][starship-add]:

```toml
scan_timeout = 0
```

When I [tidied that file][starship-tidy] last week, the line picked up a comment
saying it stopped Starship from scanning directories for project files. It
doesn't. The scan still starts, runs out of time and prints a warning on every
cold start.

[The fix][starship-fix], a day later, was to delete the line. It had been there for more than
five and a half years.

### Which pane am I in?

tmux colors only the border edges that touch the active pane, so a divider can
end up half one color and half another. I [made every border the same
color][tmux-flash], which looks better but no longer shows where the focus is.
So `prefix + b` now blinks the focused pane:

```sh
bind-key b \
  set -p window-active-style "bg=#585b70" \; \
  run-shell -b "sleep 0.25; tmux set -pu -t '#{pane_id}' window-active-style"
```

The same day, tmux's messages became [centered pills][tmux-pills]: red when it
wants a yes or no, yellow for most of the rest. Nobody needs that. I like it
anyway.

### Emacs, but the one already running

I spend most of my time in Neovim, but I keep an Emacs daemon running. Typing
`emacs` ignored it and started a second, separate Emacs. Now a [small
wrapper][emacs-wrapper] in `~/.local/bin` gets there first:

```sh
#!/bin/sh
# Open a frame on the Emacs daemon if there is one, else a standalone Emacs.
# Any option (-Q, --batch, -nw, --daemon, ...) means the real Emacs.
for arg; do
    case $arg in -*) exec /usr/bin/emacs "$@" ;; esac
done

# A daemon that is still starting has no socket yet: wait for it.
if [ "$(systemctl --user is-active emacs 2>/dev/null)" = activating ]; then
    timeout 30 systemctl --user start emacs
fi

exec emacsclient --create-frame --alternate-editor=/usr/bin/emacs "$@"
```

None of these was a real problem. All three landed within a week.

## When it's still not worth it

The fix got cheap. Deciding what I want, owning the result and being
interrupted all cost what they always did. That leaves a few cases where I
should keep my hands off.

### When it's taste

Here is the font I use for prose in Org mode, according to
[my Emacs config's][emacs-config] history:

- December 24, 11:21: Literata
- December 24, 14:23: Iosevka Etoile
- December 25, 00:01: Fira Sans
- December 25, 00:13: Iosevka Etoile
- December 27, 08:51: Aporetic Sans

That's five changes in four days. Fira Sans lasted twelve minutes. The
[commit that removed it][font-revert] says it "looked worse in use".

Each change was cheap, which is how I got to five. A rough edge has a finished
state: the warning is gone, or it isn't. A preference doesn't. When a change took an
evening, the evening told me to stop.

### When I can't explain the fix

A fix I don't understand is a rough edge with a delay on it. The agent wrote
it, but it's in my config, and I'm the one who will be reading it when it
breaks.

That Starship line is the example again. It was a tweak too, and it survived a
cleanup because it looked deliberate. It even got a comment explaining it, and
the comment was wrong. If I can't say why a change works, I'm just adding the
next one of those.

### When I'm in the middle of something

Ten minutes on tmux borders is fine. Ten minutes on tmux borders halfway
through a bug is ten minutes plus however long it takes to find my place again.
The agent does the typing, but I still have to describe the problem, check the
answer and decide if I like it.

So noticing is not the same as fixing right now. I write it down and go back to
the bug. If it still bothers me later, it's still cheap later.

## The test

I fix it if all three are true:

1. I run into it often.
2. I can say what "fixed" looks like before I start.
3. I can read the diff and explain it.

The Starship warning, the pane flash and the Emacs wrapper all pass. The fonts
fail the second one, five times.

[starship-add]: https://github.com/keelerm84/dotfiles/commit/0d52933b1b8e70920c7cb1a7935cb67f4c5cec60
[starship-fix]: https://github.com/keelerm84/dotfiles/commit/00017dc2f7a6013a886d3b7c1eef4e208a1913ba
[starship-tidy]: https://github.com/keelerm84/dotfiles/commit/3cdf71c45a1885ba5eefd1b58227248af126e8f7
[tmux-flash]: https://github.com/keelerm84/dotfiles/commit/acd39b5af5189b3654d6a3c7b22ef1cdd78d913f
[tmux-pills]: https://github.com/keelerm84/dotfiles/commit/b056f82105cf6101eb041db6e67cdf0728e3747b
[emacs-wrapper]: https://github.com/keelerm84/dotfiles/commit/9818a7899aed6107b2f12dfa60abaec5fb0ce620
[emacs-config]: https://github.com/keelerm84/.emacs.d
[font-revert]: https://github.com/keelerm84/.emacs.d/commit/db01f1761fb22cb84d2322498158b50e3c94978c
