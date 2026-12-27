# Trial Hub

A one-page workspace for the trial stage of a deal. A CRM tells me a deal is "in trial". Trial Hub breaks that one stage into the steps it actually involves, then tracks every step across every trial I'm running and tells me what to do next.

- [Open the demo](index.html): download it and open it in a browser. It runs entirely on fictional data.
- [See an example Priorities list](example-priorities.md)

![Trial Hub overview](docs/screenshots/01-overview.png)

## The problem

A CRM is good at the pipeline: which stage a deal is in, its amount, its close date. But "Evaluation" is one stage in the CRM, and the trial inside it is where most of the work happens. A single trial breaks into a dozen steps, and the CRM tracks none of them:

| Trial step | What has to happen |
|---|---|
| Setup | Agree the trial or data validation, activate the account, send the login securely |
| Kickoff follow-up | Send the recap with everything I promised on the call, and book the check-in |
| Live trial | Watch credit usage day by day, and spot accounts that never logged in or went quiet |
| Check-in | Confirm the meeting, chase what they owe me, compare results against their success criteria |
| Data validation | Submit their records to the data team, wait on results, book the review |
| Trial end | Get a decision call booked before it expires, or extend it |
| Close-out | Move the stage, set the amount, or close it lost with a reason and a date to re-engage |

With 40–80 open deals and a lot of them in trial at once, the signals for each step are spread across tools. Credit usage is on the company record, the check-in is in my calendar, the last reply is in my inbox, and what I promised is in a call recording. Checking all of that for every trial every day isn't realistic. So recaps go out late, quiet trials go unnoticed, trials expire with no decision call booked, and finished ones sit open in the pipeline.

Trial Hub doesn't replace the CRM. It sits on top of it and manages the trial stage step by step.

## How it works

```mermaid
flowchart LR
    A[Scheduled sync<br/>Claude task, hourly] --> B[Read sources<br/>HubSpot, Outlook,<br/>Fathom or Granola]
    B --> C[Classify + summarize<br/>eval type, health,<br/>promises, next step]
    C --> D[(Hub database<br/>one doc per deal)]
    D --> E[Trial Hub page<br/>ranks + renders]
    E --> F[My edits<br/>ticks, to-dos, overrides]
    F --> D
    E --> G[CRM writes<br/>stage moves, close-lost]
```

A scheduled Claude task refreshes the hub every hour, or when I press **Refresh now**. It reconciles the hub against every open HubSpot deal I own. It refreshes cheap fields in bulk, and only re-reads call transcripts and email for deals where something changed. The page itself is a Claude artifact that reads the hub's database live and works out priorities on the spot.

## Where the context comes from

| Source | What it pulls |
|---|---|
| **CRM** (HubSpot) | Open deals, stage, amount, close date, SDR, owner; trial status, credits used and trial dates from the company record; contacts |
| **Calendar** (Outlook) | Next meeting per deal, whether I sent the invite, first meeting held, meetings with companies that have no open deal |
| **Email** (Outlook) | Last reply from each prospect, whether my recap went out after the latest call |
| **Call recorder** (Fathom or Granola) | Transcripts of the latest 1–2 calls: what I committed to send, what they owe me, the use case and success criteria |

## What it creates

- **Priorities.** Deals that need a touch, grouped by reason, with a "Today" highlight. The reasons: follow-ups to send, trials ending, trials gone quiet, mid-trial check-ins, "said they'd get back to you", meetings to confirm or chase, parked deals to keep warm, no next step booked.
- **One "Right now" to-do list.** Overdue follow-ups (with what I promised on the call), calendar meetings with no CRM deal, due re-engagements and my own quick-add to-dos.
- **A card per trial.** A phase tracker (setup → activated → check-in → close-out → decision), day X of Y, credits against allocation, setup checks (login sent, CRM connected, first list built), the use case and success criteria, what they owe me, and a pre-filled follow-up email.
- **Separate views by evaluation type.** Live trials, data validations, inbound self-serve trials and closing deals each get their own tab, because each one runs differently.
- **Opp management.** Suggested stage moves with a seats × plan deal-size estimate, close-outs for trials that ended with nothing moving, a close-lost form that only asks for the fields the chosen reason needs, and a re-engage list with SDR and date.
- **Key updates.** Editable stand-up notes: top of mind, asks for my manager, movement, meetings.


## Screenshots

From the demo. Every company, person, number and date is fictional.

**Priorities: which trials need a touch today, and why.** Grouped by trial step: follow-ups to send, trials ending, trials gone quiet, people who said they'd get back to me, no next step booked.

![Priorities](docs/screenshots/02-priorities.png)

**A live trial, step by step.** Phase tracker, day 5 of 14, credits used, setup checks, success criteria, and what they owe me.

![Trial card](docs/screenshots/04-trial-card.png)

**The kickoff follow-up, pre-filled.** The things I promised on the call become the next-step bullets, with a check to resolve before sending.

![Follow-up email](docs/screenshots/05-followup.png)

**One "Right now" list.** Follow-ups with what to include, meetings that have no CRM deal, due re-engagements and my own to-dos.

![To-do](docs/screenshots/03-todo.png)

**Inbound self-serve trials.** Real signups on top. Likely spam is folded away and can be cleared in one click.

![Inbound](docs/screenshots/06-inbound.png)

**Moving the CRM stage when the trial moves.** The demo was held, so it suggests the next stage and sizes the deal from seats × plan.

![Stage move](docs/screenshots/07-stage-move.png)

**Closing out a trial that ended with nothing moving.** The form asks only for what the chosen reason needs. "Re-engage later" adds the deal to a revive list with its SDR.

![Close lost](docs/screenshots/08-close-lost.png)

**Stand-up notes.** Top of mind, asks for my manager, movement and meetings, all editable in place.

![Key updates](docs/screenshots/09-key-updates.png)

**On a phone.**

<img src="docs/screenshots/10-mobile.png" width="300" alt="Trial Hub on a phone">

## Design decisions

- **Two owners, two collections.** The sync owns each deal's document and overwrites it every run. Everything I do (ticks, to-dos, pins, overrides) lives in a separate document the sync never touches. A manual choice always beats an inference, and automation never erases my work.
- **Priorities are computed, not stored.** Rankings and "touch" rules are recalculated from the data and today's date on every render, so they never go stale between syncs.
- **The score shows its reasons.** Each deal gets a 0–100 score: ICP fit 30, engagement 25, deal size 20, next-step timing 15, health 10. The reasons show as chips, so I can see why a deal ranks where it does.
- **Promises come from the transcript, not the summary.** Summaries drop the "I'll send you…" lines. Those become the bullets in the follow-up email.
- **CRM writes are verified.** After a stage move or close-lost, the page reads the deal back and only reports success if HubSpot actually saved it. Otherwise it names the field that failed.
- **The sync stays light.** Expensive reads (transcripts, email bodies) run only when a deal has something new.
- **Each trial step has its own rule.** "Trial ends in 3 days with no decision call", "day 3 with no credits used", "recap not sent after the call": each is a separate check with its own trigger, so the hub tells me which step is slipping, not just that a deal is stale.
- **Teammates' deals stay visible but quiet.** Deals owned by someone else are tracked but kept out of my Priorities list.

## About this demo

`index.html` is the real page with the live connections replaced by a local mock:

| In my setup | In the demo |
|---|---|
| Hub database (Claude artifact storage) | An in-memory store saved to your browser's `localStorage`. **Reset demo data** restores it |
| Scheduled sync task | Fictional seed data. **Refresh now** only updates the timestamp |
| HubSpot reads and writes | Simulated against the local store and labelled "simulated" |
| Follow-up drafted from the call recording | A templated draft built from the deal's recorded promises |

Everything in it is fictional: companies use `.example` domains, phones use 555 numbers, and dates are generated relative to today. Two things in the source aren't in the demo: a per-deal "ask about this deal" chat and a post-call deal picker. Both need live mailbox and CRM access.

`test/smoke.js` clicks through every view and the main write flows and checks for console errors and network calls. `test/screenshots.js` regenerates the screenshots. Both use Playwright.

## What you need

To try it: a browser. Open `index.html`.

To run it for real:
- Claude, with artifacts and scheduled tasks, plus HubSpot, Outlook and Fathom or Granola connected
- CRM fields for trial status, credits used, credits available and trial start/end on the company record (or your equivalents)
- Your own stage IDs, owner ID and time zone in place of the demo values
- Swap `demoDb`, `startLive()` and `pushDeal()` for your database and CRM calls, and replace the seed data with a sync task that writes the same document shape

On a different CRM, calendar or call recorder? The structure carries over. Swap the tool-specific reads and writes.
