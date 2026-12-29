+++
title = "Advanced tmux styling"
date = 2026-12-28T13:00:00-05:00
description = "Centered pills for messages and prompts, and a better way to tell which pane has focus."
tags = ["tmux", "terminal"]
draft = true
+++

I spent some of this week on the parts of tmux I look at all day: the status bar, the messages that cover it, and the lines between panes. This is where it ended up.<!--more-->

{{< figure src="/images/blog/advanced-tmux-styling/overview.png" alt="A tmux window with three panes, thin blue borders, and a dark status bar with a mauve session name, two window tabs and a hostname." >}}

The colors are [Catppuccin Mocha](https://catppuccin.com/), and everything here is in [my dotfiles](https://github.com/keelerm84/dotfiles/blob/main/home/.tmux.conf). The rounded and pointed ends are Nerd Font glyphs, so your terminal needs a [Nerd Font](https://www.nerdfonts.com/). I've written them as escapes like `\ue0b6` below, because this site's font doesn't have them. tmux understands the escapes, so you can paste the snippets as they are.

## Pills

By default, a tmux message covers the whole status bar. I wanted a small pill in the middle, with the rest of the bar still showing.

It started with the config reload binding. `display-message` accepts styles, so one message can bring its own pill:

```sh
bind-key r source-file ~/.tmux.conf \; display-message -d 1500 \
  "#[align=centre]#[fg=#a6e3a1,bg=#181825]\ue0b6#[fg=#11111b,bg=#a6e3a1,bold] \uf00c tmux config reloaded #[fg=#a6e3a1,bg=#181825,nobold]\ue0b4"
```

`\ue0b6` and `\ue0b4` are the left and right caps. Each is drawn in the pill's color on the bar's background, and the text between them swaps the two around.

{{< figure src="/images/blog/advanced-tmux-styling/reload.png" alt="The status bar with a green pill in the middle that says tmux config reloaded." >}}

### Every message

tmux's own messages need `message-format`, which arrived in tmux 3.7. This version makes them all yellow:

```sh
%if "#{message-format}"
set -g message-style "bg=#181825,fg=#cdd6f4,width=60%,align=centre"
set -g message-format "#[align=centre]#[fg=#f9e2af,bg=#181825]\ue0b6#[fg=#11111b,bg=#f9e2af,bold] #{message} #[fg=#f9e2af,bg=#181825,nobold]\ue0b4"
%endif
```

The `width` and `align` in `message-style` keep the message to the middle 60% of the bar, so the session name and tabs stay visible. The `%if` skips the block on a tmux that doesn't have the option.

{{< figure src="/images/blog/advanced-tmux-styling/message.png" alt="The status bar with a yellow pill in the middle that says No next window." >}}

### Red for confirmations

A `y/n` question usually means I'm about to kill something, so those are red. The format can look at the message and pick a color:

```text
#{?#{m:*(y/n)*,#{message}},#f38ba8,#f9e2af}
```

If the message contains `(y/n)`, that's red. Otherwise it's yellow. Use it in place of each `#f9e2af` in the format above.

{{< figure src="/images/blog/advanced-tmux-styling/confirm.png" alt="The status bar with a red pill in the middle that asks Confirm kill-pane, y or n." >}}

### Input prompts only get a label

Prompts you type into can't be pills. tmux draws the typed text after the format, so it always lands outside the right cap. Those get a plain blue label instead:

{{< figure src="/images/blog/advanced-tmux-styling/prompt.png" alt="The status bar with a blue label, Open man page for, followed by the typed word tmux in plain text." >}}

The format guesses which messages are input prompts from their text. The command prompt is exactly `:`, and the others end in a space:

```text
#{||:#{==:#{message},:},#{m:* ,#{message}}}
```

The [full format](https://github.com/keelerm84/dotfiles/blob/acd39b5af5189b3654d6a3c7b22ef1cdd78d913f/home/.tmux.conf#L126) puts these together, and leaves the reload message alone. With the short version above, that one gets yellow caps around its green pill. The full one is a single very long line. If you build your own, watch the commas: inside `#{?...}` they separate the branches, so write `#[fg=...]#[bg=...]` rather than `#[fg=...,bg=...]`.

## Which pane am I in?

The usual answer is to give the active pane's border a different color. With more than two panes, that looks like this:

{{< figure src="/images/blog/advanced-tmux-styling/half-colored.png" alt="Three panes with the bottom right one active. The vertical divider is grey for its top half and blue for its bottom half." >}}

tmux only colors the edges that touch the active pane. The bottom right pane has focus, so the long divider is blue halfway up and grey the rest of the way.

There are a few other ways to show focus:

- **Arrows.** `set -g pane-border-indicators arrows` puts small arrows on the border, pointing at the active pane. It needs tmux 3.3. `colour` is the default, which colors half the border when there are exactly two panes. `both` does both.
- **Titles.** `set -g pane-border-status top` gives every pane a title line, and `pane-border-format` can style the active one differently. It costs a row.
- **Dimming.** Set `window-style` to a grey foreground and `window-active-style` to your normal one. Text that sets its own color doesn't dim.
- **Pane numbers.** `prefix + q` runs `display-panes`, which shows a big number over each pane, with the active one in its own color.

{{< figure src="/images/blog/advanced-tmux-styling/arrows.png" alt="The same three panes with small arrows on the borders pointing into the bottom right pane." >}}

{{< figure src="/images/blog/advanced-tmux-styling/dimmed.png" alt="The same three panes with the text in the inactive panes dimmed to grey, except for yellow commit hashes." >}}

I settled on making every border the same color, with no indicators:

```sh
set -g pane-border-style "fg=#89b4fa"
set -g pane-active-border-style "fg=#89b4fa"
set -g pane-border-indicators off
```

When I lose track of focus, I ask. `prefix + b` flashes the active pane's background for a quarter of a second:

```sh
bind-key b set -p window-active-style "bg=#585b70" \; run-shell -b "sleep 0.25; tmux set -pu -t '#{pane_id}' window-active-style"
```

{{< figure src="/images/blog/advanced-tmux-styling/flash.png" alt="The same three panes with the background of the bottom right pane lit up in lighter grey." >}}

`set -p` sets the style on that pane only, and `set -pu` removes it again. tmux fills in `#{pane_id}` when you press the key, so the flashed pane is cleaned up even if you move to another one before the flash ends.

## Gotchas

**Check your tmux version.** I also use a server with tmux 3.4, which has no `message-format`. The `%if` above is what lets both machines share one config.

**Old options survive a reload.** Sourcing a config only sets what's in it. Anything you've deleted from the file stays set until the server restarts. My previous theme used `status-bg`, and tmux kept painting the empty middle of the bar with it, over the new `status-style`:

{{< figure src="/images/blog/advanced-tmux-styling/stale-status-bg.png" alt="The status bar with a band of the wrong grey between the window tabs and the hostname." >}}

Unset the old options before you set the new one:

```sh
set -gu status-bg
set -gu status-fg
```
