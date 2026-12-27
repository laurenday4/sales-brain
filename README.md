# Sales Brain

AI skills I've built with Claude to handle the prep and admin around selling. I'm an account executive, and each one starts from a real part of the job.

Take anything useful. Everything here is a generalized template: names, IDs and links are placeholders, and all examples are fictional.

## Skills

| Skill | The problem | What it does | Works with |
|---|---|---|---|
| [mid-deal-meeting-prep](mid-deal-meeting-prep/) | Context for a follow-up call is scattered across the CRM, call recordings and email | Creates a one-screen prep card in Notion for every follow-up call in the week | HubSpot, Fathom or Granola, Outlook, Notion |
| [trial-hub](trial-hub/) | A CRM tracks the trial as one stage, but the trial breaks into a dozen steps (setup, login, check-in, usage, validation, close-out) that it doesn't track | A one-page app that manages the trial stage step by step across every live trial and shows what to do today (demo runs on fictional data) | HubSpot, Outlook, Fathom or Granola, Claude artifacts + scheduled tasks |
| [demo-followups](demo-followups/) | The follow-up email after a call slips on busy days, and the notes, the thread and what I promised are in three different places | A scheduled task drafts each follow-up from the call notes onto a review page, where I edit it, push it to Outlook as a draft and send it myself (demo runs on fictional data) | Granola, Fathom, Outlook, Claude artifacts + scheduled tasks |

## What's a skill?

A skill is a set of written instructions that Claude follows for a specific job. It says where to look, what to decide, what to produce and what to avoid. No code needed: each one here is a single `SKILL.md` file you can read in a few minutes.

## Use one yourself

1. Open the skill's folder and read its README.
2. Copy `SKILL.md` and replace each `<PLACEHOLDER>` with your own values.
3. Add it to Claude as a skill and connect the apps it lists.
4. Try it on one meeting before you run a full week.

Keep your filled-in copy private. It will contain your own IDs and emails.
