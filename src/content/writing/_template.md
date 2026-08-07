---
title: "Detecting Token Replay When the Token Is Valid"
description: "A session token that passes every check can still be stolen. What SecureBank's logs needed to look like before that was visible."
date: 2026-08-01
# one of: notes | research | writeups | general — drives the filter pills on /writing
category: "research"
# free-form chips shown after the category (event names, tooling)
tags: ["splunk", "securebank"]
draft: true
---

> This is a template/draft. It will not appear on the site while `draft: true`.
> Delete this blockquote, finish the post, set `draft: false`, then flip
> `SHOW_WRITING` to `true` in `src/data/site.ts` once you have 2–3 real posts.

## The problem

Write the situation first, not the tooling. What were you looking at, and what
was confusing about it?

## What the logs actually showed

Real detail here. Field names, values, what was missing.

```spl
index=securebank sourcetype=auth
| stats values(src_ip) as ips dc(src_ip) as ip_count by session_token
| where ip_count > 1
```

## Why this detection is written this way

The part most writeups skip. Explain the tradeoff — what it catches, what it
misses, and what would make it noisy in a real environment.

## What I'd do differently

Be honest about limitations. This is the section that makes a writeup worth
reading, and the one an interviewer will ask about.
