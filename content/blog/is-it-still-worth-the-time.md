+++
title = "Is it still worth the time?"
date = 2026-12-29T10:09:46-05:00
description = "The famous automation chart assumes you're the one doing the work."
tags = ["agents", "automation", "github"]
+++

There's an [xkcd chart][xkcd] most programmers can picture. It tells you how
long you can work on making a routine task faster before you've spent more time
than you'll save. Shave a minute off a weekly chore and you've earned about four
hours over five years. Spend five hours on it and you've lost.

This was a balance every programmer had to weigh. But now, the balance has
shifted.<!--more-->

<figure>
<a href="https://xkcd.com/1205/"><img src="/images/blog/is-it-still-worth-the-time/xkcd-1205.png" width="1141" height="927" alt="An xkcd chart titled Is It Worth the Time. For how often you do a task, from 50 times a day to once a year, and how much time you shave off, from a second to a day, it shows how long you can work on the improvement before you spend more time than you save across five years."></a>
<figcaption>"<a href="https://xkcd.com/1205/">Is It Worth the Time?</a>" by Randall Munroe, xkcd. <a href="https://creativecommons.org/licenses/by-nc/2.5/">CC BY-NC 2.5</a>.</figcaption>
</figure>

## The new budget

The chart's calculation assumes you do the work. But hand it to an agent, and
suddenly your time commitment is describing the problem and deciding if you like
the answer. For a small annoyance, that can be a couple of minutes.

So how do you shrink even that, and keep your focus on the task at hand?

## Close the loop

Build a small feedback loop. It takes three pieces, and a fourth if you want it:

1. A way to file feedback without leaving what you're doing.
2. Something that watches for it.
3. An agent that acts on it.
4. Optionally, a way to get the fix to you, or at least tell you it's ready.

GitHub issues can hold the feedback. They have an API, a history and a place to
argue with yourself.

**Filing** has to be nearly free, or you won't do it. From the command line, it
looks like this:

```sh
# Once per repository
gh label create feedback

gh issue create --label feedback \
  --title "Add a key that jumps to the end" \
  --body "Long lists take forever to scroll."
```

> [!TIP]
> Teach your agent to file these for you. Grumble a sentence at it
> and it can write a far more detailed report than you'd bother to type. It can
> also file one when it runs into something itself.

**Watching** is a query on a timer:

```sh
gh issue list --label feedback \
  --author "@me" --state open \
  --json number,title,body
```

> [!WARNING]
> The watcher has to remember which issues it has already picked up. Otherwise it
> starts the same one again on every pass.

**Acting** is an agent with a checkout of the project and the text of the
issue. It plans the change, makes it, runs the tests and closes the issue.

**Updating** closes the loop. Have the fix install itself, or send yourself a
notification that it's in.

## Smoothing the rough edges

I've had a loop like this pointed at a small tool of my own since the start of
December 2026, 28 days as I write this. It has handled 55 reports so far, from a
missing keyboard shortcut to events that showed up days late. All 55 are closed,
half of them within 11 minutes of being filed. The slowest took 50 minutes.

<figure>
<svg viewBox="0 0 470 184" width="100%" style="display:block;max-width:600px" role="img" aria-label="Bar chart of 55 reports by time from filed to closed. Under 5 min: 4, 5 to 10 min: 20, 10 to 15 min: 20, 15 to 20 min: 7, 20 min or more: 4." fill="currentColor" font-size="15">
<text x="114" y="24" text-anchor="end">Under 5 min</text><path d="M126 8h56a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-56z" fill="var(--link)"/><text x="194" y="24" font-weight="600">4</text>
<text x="114" y="60" text-anchor="end">5 to 10 min</text><path d="M126 44h296a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-296z" fill="var(--link)"/><text x="434" y="60" font-weight="600">20</text>
<text x="114" y="96" text-anchor="end">10 to 15 min</text><path d="M126 80h296a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-296z" fill="var(--link)"/><text x="434" y="96" font-weight="600">20</text>
<text x="114" y="132" text-anchor="end">15 to 20 min</text><path d="M126 116h101a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-101z" fill="var(--link)"/><text x="239" y="132" font-weight="600">7</text>
<text x="114" y="168" text-anchor="end">20 min or more</text><path d="M126 152h56a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-56z" fill="var(--link)"/><text x="194" y="168" font-weight="600">4</text>
<path d="M126 0v182" stroke="var(--rule)"/>
</svg>
<figcaption>How long each of the 55 reports took, from filed to closed. The average is 12 minutes.</figcaption>
</figure>

Those are mostly the agent's minutes, not mine. I type around 150 words a
minute, so even a long report takes me about 30 seconds.

I use the tool all day, and the loop smooths out its rough edges as I find them.
Fixes are applied automatically, so things just get a little nicer
without my having to make a whole thing about it. If I don't like a change, I
file another issue or two to revert it.

## Don't take orders from strangers

An issue is text from the internet. Hand it to an agent that can run commands
on your machine, and anyone who can open an issue can try to tell that agent
what to do.

The simplest fix is to keep strangers out. My repository is private. It doesn't
have to be GitHub, either. Any private place works, so long as you and the agent
both have access.

If the repository is public, you need a few rules:

- **Only act on issues you opened.** That's the `--author "@me"` above, where
  `@me` is whichever account `gh` is logged in as. Put it in the query, not the
  prompt. An agent can be talked out of an instruction, but it can't be talked
  into an issue it never saw.
- **Don't count on the label.** An issue template can add one for whoever fills
  it in.
- **Leave out the comments.** You opened the issue, but on a public repository
  anyone can reply to it. Give the agent the issue body, not the whole thread.
- **Read what gets filed in your name.** An issue your agent writes passes the
  author check, whatever it says. Mine shows me the text before it files
  anything.

Then limit what a mistake can reach. Give each issue its own branch and
worktree, and give the agent only the access that project needs. If it can run
`gh`, it can go and read those comments itself. And if a mistake would be
expensive, have the agent stop and show you the change before it goes anywhere.

## The fine print

Now I ask two things before I file something. Can I describe the problem? Will I
be able to tell it's fixed?

Hover over the original comic and it adds this:

> [!QUOTE] Randall Munroe, xkcd 1205
> Don't forget the time you spend finding the chart to look up what you save.
> And the time spent reading this reminder about the time spent. And the time
> trying to figure out if either of those actually make sense. Remember, every
> second counts toward your life total, including these right now.

These days, that might be the biggest cost.

[xkcd]: https://xkcd.com/1205/
