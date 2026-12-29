---
title: Scheduled jobs
description: Run one of your app's commands at set times, and see how each run went.
---

A **scheduled job** runs a command of your app at the times you choose: send reminders, clean up old data, make a nightly report.

Scheduled jobs work for apps with a server, on [Pulsar and Sirius](/guides/how-projects-run/). Static sites don't have them.

## Create one

Open **Deployments → Scheduled jobs** in your project and choose **New job**.

| | |
| --- | --- |
| **Command** | What to run, such as `node scripts/remind.js` or `python manage.py clearsessions` |
| **Runs** | Every few minutes, every hour, day, week or month, or **Custom** with a cron line |
| **Time zone** | The job keeps to the clock there, also when it changes for summer |
| **End it after** | The longest a run may take: 5 minutes to 6 hours |
| **If it fails** | Wait for its next time, or try again up to 3 times |

Then choose **Run now** to see that it works.

### Custom times

A cron line has five parts: minute, hour, day of the month, month, and day of the week.

| Line | Runs |
| --- | --- |
| `*/15 * * * *` | Every 15 minutes |
| `0 9,17 * * *` | Every day at 09:00 and 17:00 |
| `30 8 * * 1-5` | Monday to Friday at 08:30 |
| `0 0 1 */3 *` | On the first day of every third month, at midnight |

Jobs run at most every 5 minutes. For more than that, let the app do it itself on Sirius.

## How it runs

- **In the version that is live at that moment**, in its working directory, with your **Production** [variables](/guides/environment-variables/) and your [private network](/guides/tailscale/) if you connected one. You don't need to deploy to add or change a job.
- **In a container of its own**, with as much memory as one copy of the app, at least 512 MB. It doesn't slow down your visitors, and files it writes don't reach the app.
- **With a short wait.** Its machine takes about half a minute to start.
- **One run at a time.** If a run is still going when the next is due, the next is **skipped**.

A command that is only words runs directly, so it works in images without a shell. One with `&&`, quotes or `$NAME` runs in `/bin/sh`.

Make a job safe to repeat. If it failed halfway, or you choose to try again, it starts from the beginning.

## See how it went

The list shows each job's last runs. Open a job to see every run with how long it took, the version it ran, and what it printed.

| Run | Meaning |
| --- | --- |
| **Finished** | The command ended without an error (exit code 0) |
| **Failed** | It ended with an error or took too long. The page says why |
| **Stopped** | Someone chose **Stop** |
| **Skipped** | It didn't run: the run before it was still going, no version was live, or the project was paused or at its monthly limit |

When a job begins to fail you get an email, and one more when it works again. Turn them off with the project's alert emails in **Settings → Emails**.

## Change, pause or delete it

**Edit** and **Pause** apply from the next run. A paused job can still be run by hand. Deleting a job also deletes its runs and what they printed.

In a [team](/guides/teams/#what-each-role-can-do), developers and up can change and run jobs, and viewers can see them.

## What it costs

A run counts towards the project's [usage](/guides/scaling/#usage-and-the-monthly-limit) for as long as it lasts, at least one minute. At the smallest size, a minute costs about $0.0011, so a job that runs every hour for under a minute costs around $0.80 a month.

When a project reaches its monthly limit its jobs stop too, also on Sirius, until the new month or until you raise the limit.
