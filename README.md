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
