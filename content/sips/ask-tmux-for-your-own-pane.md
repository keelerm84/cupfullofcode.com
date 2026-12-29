+++
title = "Ask tmux for your own pane"
date = 2026-12-28T13:00:00-05:00
+++

This looks like it gives a script the name of the window it's running in:

```sh
tmux display-message -p '#{window_name}'
```

It gives you the session's current window instead, even when nobody is attached. Switch windows while the script runs and you get the wrong name. tmux sets `$TMUX_PANE` in every pane, so pass that as the target:

```sh
tmux display-message -p -t "$TMUX_PANE" '#{window_name}'
```
