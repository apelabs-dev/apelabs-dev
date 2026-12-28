---
title: The automation that turned itself off
description: Zapier and Make can switch off a workflow after repeated errors, and nobody notices. How to find automations that stopped running and keep them on.
pubDate: 2026-12-29
draft: false
---
Most people picture a broken automation as one that throws errors. The harder kind to catch throws a few errors and then stops running at all. Zapier's help center says a Classic Zap [turns itself off](https://help.zapier.com/hc/en-us/articles/8496037690637-How-to-troubleshoot-errors-in-Classic-Zaps) when 95% of its runs over the last seven days ended in errors. Make [stops scheduling a scenario](https://help.make.com/fix-errors-and-warnings) after a set number of errors in a row. Other tools have their own rules, and some also stop or hold runs when an account uses up its plan allowance. The workflow keeps its name and its place in the list. It just doesn't run.

Nothing on your side announces it. Usually the first sign is a customer asking why they never got a confirmation, or a bookkeeper noticing that weeks of invoices never synced.

## A hypothetical example

This firm is made up. Take a small bookkeeping practice. A workflow watches the payments tool for paid invoices and marks them paid in the accounting software. It works for months. Then the payments tool changes a field, the workflow errors a few times in a row, and the automation platform switches it off. The notice goes to the email of the person who built it, who left the firm in the spring. Paid invoices pile up as "open" in the books, and clients get reminders for bills they already paid.

The platform did its job: it stopped a run of failures. Nobody at the firm found out that it had.

## Why a turned-off workflow goes unnoticed

- Auto-disable is a feature. Platforms switch off failing workflows on purpose, and the notice is usually one email to the account that owns the workflow.
- Plan limits can stop or delay runs once the monthly allowance is used up, depending on the tool and the plan.
- The workflow lives under one person's account. When that person changes roles or leaves, the alerts go with them.
- A workflow can show as on and still do nothing, for example when its trigger stopped receiving events. The toggle tells you it's enabled, not that it ran today.
- Nobody owns the list. Automations get added one at a time, by different people, and no one keeps track of them all.

## How to find automations that stopped running

1. Make an inventory. List every workflow in every automation tool the business uses. For each one, write down what it does, who owns it and which accounts it connects. Mark any you didn't know existed, because nobody is watching those.
2. Check the last successful run. Look at the date the workflow last completed, not its status. For a workflow that should fire daily, a last success two weeks ago is your answer.
3. Look for paused or turned-off workflows. Filter by status, and read the account's notification email too, since that is where the shutdown notice went.
4. Check usage against the plan. See whether the account is near or over its monthly allowance, and what the tool does when it gets there.
5. Reconcile one output. Take what the workflow produces, such as invoices marked paid, and compare it with the source for the last month. The point where the two start to differ is roughly when it stopped.

## How to fix it

Turning the workflow back on is the easy part, and on its own it fixes nothing. First find out why it failed and fix that cause. Then deal with the runs that were missed: replay them if the tool supports it, or reconcile them by hand. If you restart without fixing the cause, it will switch off again for the same reason.

Then add the watchdog that was missing:

- Send failure and shutdown notices to a shared inbox someone watches, not to one person.
- Move the workflow and its connections to an account that belongs to the business.
- Add a "last ran" check: a small scheduled job, or a weekly look, that flags any daily workflow that hasn't run in two days.
- Keep the inventory from step one, review it monthly, and update it whenever someone adds or retires a workflow.
- Know your plan limit and set a usage alert before you reach it.

If you can't add a check inside the tool, a weekly calendar reminder to read the last-run dates is a fine place to start. It's boring, and it works.

## Check the last run, not the switch

A workflow that shows as on hasn't told you whether it ran. Check the date of the last successful run for each workflow you depend on, and send the alerts somewhere a person will read them.

If you find one that stopped and want help working out why, start with a free diagnostic. It's a short screen-share where you drive and we look at one problem, and you never share a password. Afterwards you get a written note on what's broken and one fixed quote for the repair. [Request a free diagnostic](/#08-contact).
