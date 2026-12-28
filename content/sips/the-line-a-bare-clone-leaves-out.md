+++
title = "The line a bare clone leaves out"
date = 2026-12-28T10:00:00-05:00
draft = true
+++

I keep repos as bare clones with a worktree per branch. But `git clone --bare` doesn't set up remote tracking branches, so `origin/main` never exists. One line fixes it, then fetch:

```sh
git config remote.origin.fetch \
  '+refs/heads/*:refs/remotes/origin/*'
```
