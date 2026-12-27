# Example follow-up

> **Fictional.** The company, people, numbers and dates are invented to show the format. This is the record the scheduled task writes for one call, and the email as it would appear on the review page.

## The call

| Field | Value |
|---|---|
| Company | Northwind Logistics |
| Call type | First demo |
| Draft kind | New email |
| To | priya.shah@northwind.example, marco.diaz@northwind.example |
| Subject | Next Steps |
| Next step | Trial review Mon Mar 8, 10:00am PT |

**Call summary** (condensed by the task, reused by rewrites and build prompts):
Priya (VP Sales) and Marco (Sales Ops). 12 SDRs. Pain: direct dials bounce, about an hour a day lost to research. Goal: operations leaders at mid-size shippers in the CRM before Q2 planning. Uses a CRM plus a sequencing tool. Committed: trial accounts, coverage summary on their 200 accounts.

## The draft

```text
Hi Priya and Marco,

Great meeting you today.

Next steps:

* Trial account set up for both of you with [CONFIRM: credit amount] credits [CONFIRM: account created]
* Marco to share the list of 200 target accounts so we can run coverage against it
* I'll send a coverage summary for that list by Wed Mar 3
* Trial review booked for Mon Mar 8, 10:00am PT

Recap:

* Reps spend the first hour of each day hunting for direct dials, and half the numbers bounce
* Goal is a clean list of operations leaders at mid-size shippers, loaded into the CRM before Q2 planning

Looking forward to seeing what the team finds.

Best,
Alex
```

## To confirm before sending

- Credit amount for the trial
- Trial account created

## Materials owed

| Item | Status |
|---|---|
| Coverage summary for their 200 target accounts | to build |
| Set up trial accounts | Rep to do |

## A later call, for contrast

Follow-up calls drop the recap and reply in the existing thread:

```text
Hi Dana and Sam,

Great catching up today.

Next steps:

* Sam - I'll extend the trial to Fri Mar 19 so the West region team can test [CONFIRM: trial extended]
* Dana - Security questionnaire answers are in the trust center: https://trust.example.com/
* Pricing for 8 seats to you by Tue Mar 9
* Decision call booked for Thu Mar 18, 1:00pm PT

Shout if anything comes up before then.

Best,
Alex
```

To confirm: trial extended; add jordan.wu@bluefin.example to the thread? (Jordan was on the call but isn't on the email thread.)
