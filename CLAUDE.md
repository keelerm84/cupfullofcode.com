# Cup Full of Code

Matthew's blog, built with Hugo. This repository is public, and so is every branch pushed to it:
`draft = true` keeps a post off the site, not off GitHub.

- Never push a draft, or open a pull request for one, until Matthew says to publish it.
- Merging to `main` publishes the site. Matthew merges.

`README.md` covers previewing and how ideas become drafts.

## Privacy

Leave these out of content, file names, commit messages, branch names and pull request text:

- clients, and private or employer-internal projects
- people, other than public figures and authors being credited
- hostnames, private paths, email addresses, account numbers

Rename things and change identifying details, or use an example that's already public. Removing the
name isn't enough if the rest of the story still points at someone. If a post touches the product
area Matthew works on in his day job (see `content/about.md`), have the post say so.

Run `bin/check-draft` before every commit is final. It catches the terms in Matthew's private list,
email addresses and home paths; it can't catch a description that gives someone away. The branch
isn't pushed yet, so when something turns up, amend it out of the history instead of adding a commit.
After changing the script, run `bin/test-check-draft`.

## Voice

First person, plain, short sentences, a little dry. Match `content/sips/` and `content/about.md`,
not the posts from 2011 to 2018. No hype, and no summary at the end that repeats the post.

Don't invent feelings, timings, anecdotes or opinions for Matthew. If the post needs one, leave a gap.

## Drafts

Create the file with `hugo new content blog/<slug>.md` or `hugo new content sips/<slug>.md`. Front
matter is TOML, and `draft = true` stays until Matthew publishes. A blog post's URL comes from its
date and title, so neither can change once it's live.

A **sip** is one small thing, a paragraph or two and maybe a snippet. Write it in full.

A **post** starts as an outline Matthew can iterate on:

- a working title, and a one-line `description`
- a first section, "Notes for Matthew", that says who the post is for and the one thing they should
  take away; it comes out before publishing
- a drafted opening paragraph
- a heading for each section, with two to four bullets saying what goes there
- real code and commands, run or checked against the source
- links to public sources, each one opened and checked

Write a gap as a visible line, with a question Matthew can answer in a sentence or two:

    TODO(matthew): What made you give up on the old setup?

Don't use HTML comments for gaps or notes. The site renders raw HTML, so they'd reach the live page.
`bin/check-draft --publish` fails while a TODO or `draft = true` is left.
