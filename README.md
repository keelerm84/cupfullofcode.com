# cupfullofcode.com

My blog. Built with [Hugo](https://gohugo.io); the theme lives in `layouts/` and `assets/`.

```sh
hugo server -D                      # preview, drafts included
hugo new content blog/my-post.md    # a full cup
hugo new content sips/my-note.md    # a sip
```

New files start as drafts, which the preview labels "Draft" and the live site leaves out. Remove `draft = true` and push to `main` to publish. Sips appear in the
navigation and on the home page once one is published.

Posts older than five years get a "gone cold" banner. Set `cold` in the front matter to add a
specific message, or `cold = false` to hide it.

GitHub Pages must be set to deploy from GitHub Actions (Settings, Pages, Source).

## Ideas and drafts

An idea is a todo in the [scry](https://github.com/keelerm84/scry) project "Cup Full of Code" whose
title starts with `Post: ` or `Sip: `. The `blog` factory (`scry/blog.toml`) drafts it on a local
branch, checks it for private details, and waits for me to iterate. Nothing is pushed until I say to
publish. `CLAUDE.md` has the rules for drafts.

```sh
scry capture -p "Cup Full of Code" "Sip: ..."     # capture an idea
scry factory run --todo <id> --factory blog       # draft it now
scry todo done <id>                               # turn it down
hugo server -D                                    # preview, from the draft's worktree
bin/check-draft                                   # look for private details
```

Turn an idea down with `done`, not `rm`, so it's remembered and not suggested again. Keep a draft's
work item open until it's published: closing it stops the run and removes the worktree.

Claude Code sessions capture ideas as they come up. Every Sunday the `blog-ideas` schedule
(`scry/schedule.toml`) looks for more in the week's public commits, then starts a draft of the oldest
idea unless two are already under way.

### Setup, once

From a worktree with these files, after they're on `main`:

1. Let `origin/main` resolve, so new drafts start from the current `main`:

   ```sh
   git config remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'
   git fetch origin
   git remote set-head origin main
   ```

2. List the names that must never be published, one per line. The file sits in the bare repository,
   outside every worktree, so it can't be committed. `bin/check-draft` refuses to run without it.

   ```sh
   $EDITOR "$(git rev-parse --git-common-dir)/private-terms.txt"
   ```

3. Install the factory and the schedule. The schedule goes in `local.toml`, not `config.toml`: a list
   of schedules in the included file replaces the one in the main file.

   ```sh
   mkdir -p ~/.config/scry/factories
   cp scry/blog.toml ~/.config/scry/factories/
   { echo; cat scry/schedule.toml; } >> ~/.config/scry/local.toml
   scry service reload
   scry factory list && scry schedule
   ```

   After changing `scry/blog.toml`, copy it again. Change the installed schedule in `local.toml`.

4. Have sessions capture ideas, by adding this to `~/.claude/CLAUDE.md`:

   > When something in a session would make a good blog post or sip (a gotcha that took a while, a
   > tool trick, a decision with a general lesson), call `capture_todo` with project "Cup Full of
   > Code" and a title starting "Post: " or "Sip: ". Give the point, what happened, and public links.
   > Leave out client, employer and private project names, people and hosts. At most one per session,
   > mentioned in one line.
