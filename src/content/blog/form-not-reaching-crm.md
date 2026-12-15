---
title: 'The form that says "Thanks!" and tells nobody'
description: 'Your contact form says "Thanks!" but the lead never reaches your CRM. How to check for this silent failure in an afternoon, and how to fix it.'
pubDate: 2026-12-15
draft: false
---
A contact form makes a promise in two halves. The visitor sees the first half: a confirmation message. The second half happens out of sight, where the submission has to reach a CRM, a calendar or someone's inbox. When the second half breaks, the first keeps working. The visitor reads "Thanks, we'll be in touch." Nobody gets in touch, because nobody knows the request exists.

It's the failure we use as the sample on our home page, and it makes a good first teardown because you can check for it yourself.

## A hypothetical example

This business is made up. Picture a three-person plumbing company with a "Request a quote" form on its website. A form tool catches each submission, and an automation creates a lead in the CRM and emails the office manager. One day the CRM connection expires. The form still says "Thanks!" The submissions still sit in the form tool's own log. The CRM gets nothing, the email never goes out, and the office manager reads a quiet inbox as a quiet week.

Nothing here is exotic. Every piece worked on the day it was set up. The trouble is that each piece reports only to itself.

## Why form submissions stop reaching the CRM without an error

The same few causes come up again and again:

- The confirmation is decoupled from the result. The thank-you page appears when the form is received, not when the lead lands anywhere.
- A connection expires or gets revoked. Passwords change, people leave, tokens lapse. The automation keeps running and keeps failing.
- A field changes. Someone renames or removes a field in the CRM or the form, and the automation now sends data the CRM rejects.
- The alert goes to the wrong place: spam, a mailbox nobody reads, or someone who left.
- Errors have nowhere to go. The automation records each failure in a history screen nobody opens.

## How to check your form, step by step

You can check most of this in an afternoon without changing any settings.

1. Submit a test with a marker. Fill out the form with a name like "ZZ test 0412" and an email address you control, then follow it. Did it reach the CRM? Did the notification arrive, and where?
2. Compare counts. Take the last 30 days, count submissions in the form tool, and count new leads from that form in the CRM. The numbers should match. If they don't, the gap is your list of missing leads.
3. Read the automation's run history. Look for errors, skipped runs, or a long stretch with no runs at all. A silent week on a form that usually gets traffic is a warning sign.
4. Check whose login the connection uses. If the link between form and CRM runs on one employee's account, it breaks the day that account changes.
5. Check where the alert lands. Trigger the notification on purpose and see whose inbox it reaches.

The count comparison is the strongest of these. It needs no technical skill, and it catches failures a single test can miss, such as one that only breaks when a certain field is left blank.

## How to fix it

The repair has two parts: fix the break, then make the next one loud.

First, fix the break. Reconnect or replace the expired connection, restore the field mapping, and re-run the submissions that never arrived. The form tool's own log is usually the record of what was missed, so recover the leads from there and follow up while those people still remember asking.

Then make failure loud:

- Add an error path to the automation so a failed run sends an alert to an inbox someone watches, not only to the history screen.
- Put the connection on a shared account that belongs to the business, not to one person.
- Add a weekly summary that lists how many submissions came in and how many leads were created. If the two numbers differ, someone sees it.
- Where the tool allows it, show the success message only after the CRM accepts the record.

None of this needs new software. Most of it is configuration in the tools you already have.

## Start with the count

If a form on your site feeds a CRM, do the count comparison this week. It answers the question the "Thanks!" message can't: did every lead that was sent arrive?

If the numbers don't match and you'd like a second pair of eyes, start with a free diagnostic. It's a short screen-share where you drive and we look at one problem, and you never share a password. Afterwards you get a written note on what's broken and one fixed quote for the repair. [Request a free diagnostic](/#08-contact).
