---
name: demo-followup-email
description: "Draft a post-demo/discovery-call follow-up email to the prospect from Fathom/Granola call notes, in a next-steps + recap format. Use when asked to write, draft, or send a follow-up email after a call."
---

# Demo follow-up email

## Configuration

| Placeholder | What to put there |
|---|---|
| `<YOUR_FIRST_NAME>` | The name you sign off with |

## What this does and why

After a first demo or discovery call, the rep sends the prospect a short
follow-up email: what happens next, and a quick acknowledgment that shows
they listened: the prospect's biggest blocker and what they're trying to
achieve. This skill pulls the actual call notes or transcript so the email is
grounded in what was said, then drafts it in the rep's format and tone so
it's ready to send with minimal editing.

The recap is NOT a meeting summary. It is 1-3 bullets max, consolidated,
stated in the prospect's own terms: their biggest pain/blocker, and what
they're trying to achieve. Skip pricing detail, demo mechanics, and anything
that doesn't help the prospect feel heard.

## The workflow

### 1. Identify the call

The rep will usually name the prospect or company ("draft the follow-up for
Priya at Northwind"). Find the matching recording:

- **Fathom**: `search_meetings` (query = company/person name) or
  `list_meetings` to get `recording_id`, `title`, `url`, invitees.
- **Granola**: `search_meetings` to find the meeting and its `meeting_id`.

If both are connected and the rep didn't specify, prefer Fathom, then fall
back to Granola. If several calls match, pick the most recent one unless told
otherwise, and say which one you used. If nothing matches, ask for a link or
the exact meeting title rather than guessing. If the rep pastes a transcript
or notes directly in chat, skip this step and use that.

### 2. Pull the full transcript/notes

Fetch the verbatim transcript or notes: `get_meeting_transcript` (Fathom:
`recording_id` + `url`; Granola: `meeting_id`), or the meeting summary if the
transcript isn't available. Read the whole thing. Ground every line of the
email in what was actually said. Do not invent commitments, numbers, or
timelines.

### 3. Ask about post-call status updates (only if needed)

Some "next steps" bullets describe things the rep or their team did *after*
the call (e.g. "trial activated with 50 credits", "access enabled", "extra
credits added"). These usually aren't in the transcript. If the notes mention
internal follow-up actions (enabling access, adding credits, setting up an
account) and the rep hasn't said the current status, ask in one short
question before drafting rather than guessing or leaving it vague. If they've
already stated it ("trial is activated with 50 credits"), use it.

### 4. Extract the two sections

**Next steps**: concrete, forward-looking bullets: what's already been done
(access enabled, credits loaded), what the prospect will do before the next
touchpoint (test a list, review a doc), and the next scheduled call with its
actual date and time. Pull the confirmed next-call date/time directly from
the meeting notes' "next steps" or "follow-up" section.

**Recap**: 1-3 consolidated bullets on the prospect's pain points/blockers
and what they're ultimately trying to achieve. Merge related points rather
than listing every detail. For example, combine "no RevOps support" and
"systems built for the wrong use case" into one bullet if they're the same
underlying blocker. This section should make the prospect feel heard, not
re-summarize the whole call.

### 5. Draft the email

Match this exact structure and tone:

```
Hi [First name],
Great meeting you [today/yesterday].
Next steps:

* [Bullet, capital letter start, concise, no trailing fluff]
* [Bullet: include concrete dates/times for confirmed calls]
* [Bullet]

Recap:

* [Pain/blocker bullet, capital letter start, consolidated]
* [Goal/what-they're-trying-to-achieve bullet]

[One closing line inviting questions and/or expressing interest in their
feedback/next step.]
Best,
<YOUR_FIRST_NAME>
```

Style rules:

- No subject line needed unless asked for one.
- No bold headers, no markdown emphasis: plain text "Next steps:" and
  "Recap:" labels, exactly like the template.
- Every bullet starts with a capital letter.
- Bullets are short, one line each where possible. No hedging language
  ("just", "I think maybe"), no filler openers ("I hope this finds you
  well").
- Recap stays to 1-3 bullets. If the source material suggests more, keep
  consolidating until it fits. Don't pad next steps to compensate.
- Closing line is short and low-friction: invite questions or feedback.
  Don't introduce a new ask unless the rep specifies one.
- Sign-off is just "Best," plus name, nothing more.

### 6. Present for review

Show the full drafted email in chat and ask if the rep wants changes before
sending. Don't send it on their behalf unless they explicitly ask (e.g. via a
connected email tool). If any detail in "next steps" is unconfirmed (a status
they haven't given you, a date not in the notes), flag it explicitly rather
than guessing.

## Guardrails

- Ground everything in the transcript/notes; don't invent commitments,
  numbers, or dates.
- Recap = pain points + goal, consolidated to 1-3 bullets. Never a full
  section-by-section rehash of the call.
- Ask about post-call operational status (credits, access, account setup)
  rather than assuming it's done or leaving it vague.
- Don't send the email until the rep has approved the content.
