# Demo Follow-Ups

After every sales call, Claude drafts the follow-up email from the call notes and puts it on a review page. I edit it there, push it to Outlook as a draft, and send it from Outlook.

- [Open the demo](index.html): download it and open it in a browser. It runs entirely on fictional data.
- [See an example follow-up](example-followup.md)
- [Read the scheduled task prompt](scheduled-task.md) and [the email skill](SKILL.md)

![Demo Follow-Ups overview](docs/screenshots/01-overview.png)

## The problem

The follow-up email is the first thing a prospect sees after a call, and it should go out the same day. On a day of back-to-back calls it slips: the notes are in the call recorder, the thread to reply to is somewhere in my inbox, and the things I promised on the call are easy to forget by the time I sit down to write.

I also didn't want an automation that sends email for me. A follow-up has to be right: the date of the next call, what I committed to, who's on the thread. So the job is split. Claude does the drafting and the lookups; I review and send.

## How it works

```mermaid
flowchart LR
    A[Scheduled task<br/>hourly, weekdays] --> B[Find finished calls<br/>Granola + Fathom]
    B --> C[Draft the email<br/>first demo or follow-up]
    C --> D[Find the thread<br/>Outlook search]
    D --> E[(Page database<br/>one record per call)]
    E --> F[Review page<br/>edit, rewrite, build]
    F --> G[Push to Outlook<br/>as a draft]
    G --> H[I send it]
    H --> I[Sent sweep<br/>marks it sent]
    I --> E
```

1. A scheduled Claude task runs hourly on weekdays. It finds calls from the last 6 hours with at least one external attendee.
2. It drafts the email with the [demo-followup-email skill](SKILL.md): a "Next steps" + "Recap" format for first demos, "Next steps" only for later calls. Anything it can't confirm from the notes goes inline as `[CONFIRM: ...]`.
3. It works out where the email belongs: a new email for a first demo, or a reply-all in the existing thread for a later call. It lists every deliverable I promised on the call.
4. It writes one record per call to the review page's database. It never creates drafts, sends email or builds documents.
5. On the page, I edit the email, ask Claude to rewrite it, and push it to Outlook as a draft. From there I send it myself.
6. Each run, and each time I open the page, it checks my sent mail and moves sent follow-ups to "Sent".

## Where the context comes from

| Source | What it pulls |
|---|---|
| **Call recorder** (Granola and Fathom) | Calls from the last 6 hours, attendees, AI summary and notes; the transcript when needed. Fathom is checked across all recorders, because teammates often record my calls |
| **Email** (Outlook) | Whether there's an earlier thread with the prospect (first demo or not), the message to reply to and its participants, and my sent mail for the sent sweep |
| **Claude** (on the page) | Rewrites the draft from a one-line instruction, using the call summary and the open confirms |

## What it creates

- **A record per call** in the page's database: company, call type, recipients, subject, draft, items to confirm, materials owed, next step and a condensed call summary.
- **An Outlook draft**, only when I press **Push to Outlook draft**. New emails go to everyone external on the call; follow-ups are reply-all drafts in the existing thread. Every draft BCCs the CRM's logging address, gets my signature and is tagged "Follow-up: To send".
- **A build-in-chat prompt** for anything I owe them. **Create** suggests each material from the call plus common ones (coverage snapshot, ROI summary, trial plan, pricing summary). It copies a prompt with the call's notes into a new Claude chat, so the material is built from what was actually said.

## Screenshots

From the demo. Every company, person, email and date is fictional.

**A first-demo follow-up, ready to review.** Next steps with the real date of the next call, a two-line recap in the prospect's words, and two `[CONFIRM]` items I need to check before sending.

![First demo follow-up](docs/screenshots/02-first-demo.png)

**A later call, as a reply in the existing thread.** No recap. Bullets address people by name, and the trust center link answers the security question from the call.

![Follow-up call reply](docs/screenshots/03-follow-up-reply.png)

**Asking Claude to change it.** One line of instruction, a rewritten draft, and Undo if I don't like it.

![Rewrite](docs/screenshots/04-rewrite.png)

**Pushed to Outlook.** The card moves to "In Outlook, waiting to send" and links straight to the draft.

![Pushed to Outlook](docs/screenshots/05-pushed.png)

**Building what I promised.** The materials from the call come first. Picking a few builds a prompt that carries the call notes into a new chat.

![Create](docs/screenshots/06-create.png)

**On a phone.**

<img src="docs/screenshots/07-mobile.png" width="300" alt="Demo Follow-Ups on a phone">

## Design decisions

- **Nothing goes out without me.** The scheduled task only writes records. Drafts are created when I press a button, and only I send. A wrong date or a missing person on the thread costs more than the minute it takes to review.
- **Unknowns are marked, not guessed.** Anything not in the notes (credits added, trial extended, a date) becomes `[CONFIRM: ...]` in the email and in a confirms list, so it can't slip through.
- **Follow-ups reply in the existing thread.** The task finds the newest "Next Steps" thread with the prospect, so the whole conversation stays in one place. If someone from the call isn't on that thread, it asks whether to add them.
- **Re-pushing a reply makes a fresh draft.** A reply draft's body can't be edited without losing the quoted thread. So each push creates a new reply-all draft and deletes the old one.
- **The page lists materials but doesn't build them.** What's worth building depends on the deal. The page suggests, I pick, and the build happens in a chat where I can steer it.
- **The call summary travels with the record.** The task condenses the notes once (who, pains, goals, numbers, commitments). Rewrites and build prompts reuse it, so nothing has to re-read the transcript.
- **Sent is detected, not ticked.** A follow-up counts as sent when a message from me with the same subject shows up after the draft was created. Nothing to remember to mark.
- **Closing out is undoable.** No-shows and calls that don't need a follow-up can be closed out, with Undo and a Restore list.
- **One call, one record.** Records are keyed on the meeting ID, and a call captured by both recorders is kept once (richer notes win), so hourly runs never duplicate.

## About this demo

`index.html` is the real page with the live connections replaced by a local mock:

| In my setup | In the demo |
|---|---|
| Page database (Claude artifact storage) | An in-memory store saved to your browser's `localStorage`. **Reset demo data** restores it |
| Scheduled task writing records | Fictional seed data |
| Outlook (create drafts, check sent mail) | Simulated: returns a fake draft ID, and finds nothing sent |
| Claude rewriting the draft | Simulated: trims a bullet and the closing line, whatever you ask |

Everything in it is fictional: companies use `.example` domains and dates are generated relative to today.

`test/smoke.js` clicks through the main flows and checks for console errors and network calls. `test/screenshots.js` regenerates the screenshots. Both use Playwright.

## What you need

To try it: a browser. Open `index.html`.

To run it for real:
- Claude, with artifacts and scheduled tasks, plus Outlook (Microsoft 365) and Granola or Fathom connected
- The page published as a Claude artifact with a `followups` collection, and the values in its Configuration block filled in
- The [scheduled task prompt](scheduled-task.md) with its placeholders filled in
- The [email skill](SKILL.md) added to Claude, edited to match how you write
- Remove the `DEMO MODE` block at the bottom of the script and call `startLive()`, which connects the page's database, your Outlook connector and Claude

On a different email tool or call recorder? The structure carries over. Swap the tool-specific reads and writes.
