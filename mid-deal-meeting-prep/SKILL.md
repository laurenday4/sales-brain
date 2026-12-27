---
name: "mid-deal-meeting-prep"
description: "Prep an account executive's mid-deal (non-first) calls: trial kickoffs, check-ins, closes, validation reviews. Writes a one-screen card per call to a Notion database, ordered Mon-Fri, and shares it with teammates who are on the invite."
---

# Mid-deal meeting prep

For every call with a prospect that is **not** a first demo, write a short card the rep can glance at during the call and know what's going on and what to do, without reading a lot.

Triggers: "prep my follow-ups this week", "prep my mid-deal calls", "prep my [Company] check-in", "prep tomorrow's non-first meetings".

## Configuration

Replace every `<PLACEHOLDER>` before using this skill. Keep your filled-in copy private.

| Thing | Value |
|---|---|
| Notion database URL | `<NOTION_DATABASE_URL>` |
| Notion data source | `collection://<NOTION_DATA_SOURCE_ID>` |
| "This week" view (grouped Mon-Fri) | `view://<NOTION_THIS_WEEK_VIEW_ID>` |
| HubSpot portal ID | `<HUBSPOT_PORTAL_ID>` |
| Rep: name | `<REP_NAME>` |
| Rep: email | `<REP_EMAIL>` |
| Rep: HubSpot owner ID | `<REP_HUBSPOT_OWNER_ID>` |
| Rep: Notion user ID | `<REP_NOTION_USER_ID>` |
| Rep: time zone | `<TIME_ZONE>` |
| Your company's email domain | `<COMPANY_DOMAIN>` |

**Teammates to share with** (if on the invite, see Step 5):

| Teammate | Match on invite | Notion user ID |
|---|---|---|
| `<TEAMMATE_NAME>` | `<TEAMMATE_EMAIL>` | `<TEAMMATE_NOTION_USER_ID>` |

**Deal stages** (map your own CRM pipeline):

| Stage | HubSpot stage ID |
|---|---|
| Qualified | `<STAGE_ID>` |
| Trial | `<STAGE_ID>` |
| Proposal | `<STAGE_ID>` |

## Step 1: Find the meetings

1. HubSpot `MEETING` search in the date window (default: next business week), two filter groups (OR): `hs_attendee_owner_ids` CONTAINS_TOKEN the rep's owner ID, and `hubspot_owner_id` EQ the rep's owner ID.
2. **Also check the rep's calendar** (e.g. Outlook) for the same window. Some meetings never sync to the CRM.
3. Skip internal meetings (all attendees on your company's domain), cancelled meetings, and first demos.
4. **Not a first demo** = the company already had a completed meeting with a rep, or has a deal past the first stage. If a meeting was booked before the first call happened, it is still a follow-up.
5. **Do not dedupe on HubSpot meeting ID alone.** Reschedules create a new meeting ID. Also match on company + date. If a row already exists for the same company and call, update it and repoint `HubSpot meeting ID`; don't create a second row.

## Step 2: Gather context (per meeting, newest first)

- **CRM (HubSpot):** deal (amount, stage, close date), company and contact notes, emails, calls.
- **Call recorder (Fathom or Granola):** find calls with this company, recorded by the rep first, then by anyone on the team. Read the summaries of the last 1-3.
- **Email (e.g. Outlook):** threads with the attendees (last 60 days). Look for open questions they sent, promises the rep made, docs owed both ways, renewal dates.
- **Data enrichment tool:** only if a prep item needs it. If a lookup spends credits, say so.

## Step 3: Classify the call

`Call type`: Trial kickoff · Trial check-in · Trial close · Validation review · Discovery follow-up · Customer check-in · Re-engage.
`Stage`: Qualified · Trial · Proposal · Customer · Closed Lost · Unknown.

## Step 4: Write the card

One screen. Bullets are fragments, not paragraphs.

```
<callout icon="🎯" color="blue_bg">
<b>[Time] · [length] · [Call type]</b> · [one line: what a win on this call is]
</callout>

### Purpose & goal

<b>Why we're meeting</b>
- [where the deal is and why this call exists]

<b>A win looks like</b>
- [specific outcome: decision, signature date, next meeting, data owed]

### Their use case and pains

- [what they're buying for, current tool, concrete pains with numbers]

### What we still don't know (to close)

- [ ] <b>[biggest unknown]</b> e.g. When does the current vendor contract end? Notice period?
- [ ] Who signs / who else approves?
- [ ] Budget vs proposal; what they pay today
- [ ] Seat count / users
- [ ] Procurement, security, legal steps
- [ ] Success criteria met? Gaps left?

### Run of show

1. [step] ([n] min)
2. ...
(last step includes asking the unknowns above + locking the next step)

### Prep before the call

- [ ] [docs to have ready, questions we promised to answer, things to confirm internally]

<i>Sources: [CRM, call dates, email thread dates].</i>
```

"What we still don't know" lists only real gaps for this deal, phrased as questions the rep can ask. Lead with the one that most blocks the close.

## Step 5: Write the Notion row

| Property | Value |
|---|---|
| `Meeting` | "[Company] · [Call type] · [D Mon]" |
| `Meeting time` | Start/end datetime, `is_datetime` = 1 |
| `AE` | The rep's Notion user ID |
| `Company` | Company name |
| `Stage`, `Call type` | From Step 3 |
| `Attendees` | "Name, Title; Name, Title" (external; note internal attendees) |
| `Attendee emails` | External emails only, from the CRM or invite. Never guess an email |
| `Prep to do` | Ticked if the prep list has open items |
| `Status` | Prepped, or Needs review if key context is missing |
| `HubSpot meeting ID`, `HubSpot company` | IDs / record URL |
| `Last prepped` | Today |
| `Week` | "Week of [D Mon]" = Monday of the meeting's week. Select: if the option doesn't exist, add it at the END of the option list (ALTER COLUMN listing all existing options first) so weeks stay in order |
| `Day` | Mon / Tue / Wed / Thu / Fri |
| `Shared with` | Teammates from the configuration table who are on the invite |

**Sharing:** if anyone is in `Shared with`, add one line at the very top of the page body, above the callout: `Shared with <mention url="user://[Notion user ID]"/> (on the invite)`. The mention sends them a Notion notification with the link. On updates, add it only if it isn't already there.

## Step 6: Point "This week" at the current week

At the end of every run, update the "This week" view so it shows the week the rep is working through (current Mon-Fri; on a weekend, the coming week): name `This week · [D Mon]`, configure `CLEAR FILTER; FILTER "Week" = "Week of [D Mon]" AND "Status" != "Cancelled"; GROUP BY "Day" HIDE EMPTY; SORT BY "Meeting time" ASC`.

## Step 7: Report back

- For a batch, prep the first day first and show it for approval before doing the rest (unless the rep says to do all).
- End with a short table: day · time · company · call type · Notion link, plus any row marked Needs review and why, and who it was shared with.

## Rules

- Don't promise product capabilities, access or limits that haven't been confirmed internally.
- Don't invent numbers, dates, or names. If unknown, it goes under "What we still don't know".
- Style: direct, concise, bullets, no filler.
