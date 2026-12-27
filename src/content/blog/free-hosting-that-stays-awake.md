---
title: "Free hosting for full-stack projects: how I brought five demos back online"
description: "Why free demos die, and the setup that keeps mine online for ₹0 a month: Vercel, Neon, Render, MongoDB Atlas and one uptime check."
date: 2026-12-27
tags: [Deployment, Vercel, PostgreSQL, Free hosting]
project: mynotes
faq:
  - q: Why does my free project stop working after some time?
    a: Usually because the database was paused or deleted after a period without visitors, the server's disk was wiped on restart, or the AI model name in the code was retired. The server itself is often fine.
  - q: Which free hosting works for a FastAPI or Node.js project?
    a: Vercel works well for apps that answer one request at a time, with Neon for PostgreSQL. Apps that keep a connection open, such as a WebSocket chat, need a normal server such as Render.
  - q: How do I stop a Render free server from sleeping?
    a: Add a small health address to your app and let a monitoring service such as UptimeRobot open it every five minutes. Keep only one such server per account, because the free hours are shared.
---

In December 2026 I opened every project on my resume the way a recruiter would: by clicking the link. Two did not open at all. One showed a database error. Two took so long to wake up that most people would have left.

The code was fine in most of them. The free services underneath had gone away. This post covers why that happens and the setup that now runs all five for ₹0 a month.

## Why free demos die

- **The database goes first.** Free databases are often paused, and sometimes removed, after a quiet period. The app starts, asks for data and gets an error.
- **The disk is temporary.** Many free servers wipe their disk on restart. SQLite files and uploads disappear with it.
- **The server sleeps.** After some minutes without visitors it stops, and the next visitor waits for it to start.
- **An outside name changes.** One of my projects called an AI model that had since been retired. Nothing in my code had changed, and it still broke.

## Pick the host by how the app talks

One question decides most of it: does the app answer and finish, or does it keep a connection open?

| The app | Where it runs now | Why |
| --- | --- | --- |
| [ERP Graph Explorer](/projects/erp-graph-explorer/) | Vercel and Neon | Each question is one request |
| [CortexAI Agent](/projects/cortexai-agent/) | Vercel and Neon | Same, with vectors in Postgres |
| [MyNotes](/projects/mynotes/) | Vercel and Neon | Small and quick |
| [Land Records AI Assistant](/projects/land-records-ai-assistant/) | Vercel | No database needed |
| [World Chat](/projects/world-chat/) | Render and MongoDB Atlas | WebSockets need a server that stays on |

Vercel runs code only when a request arrives, so there is no server to fall asleep. The first visit after a long rest is still slower, because the code has to load. The slowest I measured was about 8 seconds.

[Neon](https://neon.com) is PostgreSQL that rests when nobody uses it and wakes by itself on the next query. That matters more than its size limits. I passed on a database that needs a person to press a button after a quiet week.

## Expect dropped connections

A database that rests will also close old connections. If your app keeps a pool, it may hand out a dead one. Check a connection before using it:

```python
pool = ConnectionPool(
    database_url,
    min_size=0,       # hold nothing open while idle
    max_size=4,
    max_idle=60,
    check=ConnectionPool.check_connection,
)
```

`min_size=0` also lets the database rest, which saves the free hours.

## Keep one server awake

World Chat needs a server that never sleeps. I gave it a small address that also checks the database:

```python
@app.api_route("/health", methods=["GET", "HEAD"])
async def health():
    ...
```

[UptimeRobot](https://uptimerobot.com) opens it every five minutes. That keeps the server awake and emails me if it stops. Because the check touches the database too, MongoDB Atlas sees regular use and has no reason to pause it.

Render's free hours are shared across an account, so only one server should be kept awake this way. Read the host's rules before you do it, because they change.

## Protect the free quota

A public demo with an AI key can be used up by one visitor in an afternoon. CortexAI has daily limits per visitor and for everyone together. ERP Graph Explorer shows a clear message when the free AI limit is reached, instead of a long technical error.

## A checklist for your own projects

1. Open every link on your resume in a private window, on mobile data.
2. Move SQLite files and uploads to a real database.
3. Put model names and addresses in settings, not in the code.
4. Add a `/health` address that checks the database too.
5. Set one uptime check with an email alert.
6. Look again after a week, and after a month.

Free plans are not a promise. They change, and some end. But a working demo that costs nothing beats a perfect one that does not open.
