# Mid-deal meeting prep

Creates a one-screen prep card in Notion for every follow-up sales call in the week: trial kickoffs, check-ins, closes and validation reviews.

- [See an example card](example-card.md)
- [Read the skill](SKILL.md)

## The problem

First demos usually get proper prep. The calls after them often don't, even though that's where deals are won or stalled. The context exists, but it's spread across CRM notes, call recordings and email threads.

## How it works

```mermaid
flowchart LR
    A[Find follow-up calls<br/>HubSpot + Outlook calendar] --> B[Gather context<br/>HubSpot, Fathom or Granola, Outlook]
    B --> C[Classify<br/>call type + deal stage]
    C --> D[Write the card]
    D --> E[Save to Notion<br/>grouped Mon-Fri]
    E --> F[Share with teammates<br/>on the invite]
```

Ask Claude something like "prep my follow-ups this week" or "prep my Acme check-in".

## Where the context comes from

| Source | What it pulls |
|---|---|
| **CRM** (HubSpot) | Meetings, deal amount, stage, close date, notes, logged emails and calls |
| **Call recorder** (Fathom or Granola) | Summaries of the last 1-3 calls with the company |
| **Email** (Outlook) | Last 60 days of threads: open questions, promises made, documents owed, renewal dates |
| **Calendar** (Outlook) | Meetings that never synced to the CRM, and who's on the invite |
| **Data enrichment tool** (optional) | Company or contact data, only when a prep item needs it |

## What it creates in Notion

- **A page per call** in a meeting prep database, with the full card in the page body
- **Filled-in properties:** company, meeting time, deal stage, call type, attendees and prep status
- **A "This week" view** grouped Monday to Friday, moved to the current week on every run
- **A notification to teammates** on the invite, through a Notion mention
- **Updates, not duplicates:** if a call already has a page, the skill updates it

## Design decisions

- **One screen per card.** It has to be readable during a live call, so bullets are fragments.
- **Unknowns get their own section.** Contract end date, signer, budget and procurement steps are written as questions to ask, with the biggest blocker first.
- **Every card defines a win.** Each call needs a specific outcome, such as a decision, a date or a next meeting.
- **It checks both the CRM and the calendar.** Some meetings never sync to the CRM.
- **It handles reschedules.** A rescheduled meeting gets a new ID, so the skill also matches on company and date to avoid duplicates.
- **It never fills gaps with guesses.** A missing number, date or name becomes a question, and thin cards are marked "Needs review".
- **The rep approves the first day** before it preps the rest of a batch.

## What you need

- Claude, with HubSpot, Fathom or Granola, Outlook and Notion connected
- A Notion database with the properties listed in Step 5 of the skill

On a different CRM, call recorder or email tool? The structure carries over. Swap the tool-specific steps.
