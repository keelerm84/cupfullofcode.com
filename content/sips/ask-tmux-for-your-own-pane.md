+++
title = "Ask tmux for your own pane"
date = 2026-12-28T13:00:00-05:00
draft = true
+++

A script that asks tmux for the current pane gets the one with focus, which may not be the one it's running in. tmux sets `$TMUX_PANE` in every pane, so pass that as the target:

```sh
tmux display-message -p -t "$TMUX_PANE" '#{window_name}'
```
