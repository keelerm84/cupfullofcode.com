+++
title = "Kill the server, not the browser"
date = 2026-12-28T11:00:00-05:00
draft = true
+++

`lsof -ti tcp:8080` lists everything using that port, including the browser with your page open. Pipe it to `kill` and both go down. Ask for the listener instead:

```sh
lsof -ti tcp:8080 -sTCP:LISTEN | xargs kill
```
