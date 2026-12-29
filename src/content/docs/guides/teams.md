---
title: Teams
description: Share projects with others and decide what each person can do.
---

You start with a **personal space**: only you can see the projects in it. To work with others, create a **team**, invite people, and move projects into it.

The menu at the top left of the dashboard changes the team you're looking at. Projects, deployments and the overview follow it.

## Create a team

1. Open the menu at the top left and choose **Create a team**.
2. Give it a name.
3. Under **Invite someone**, enter an email address and choose a role.

We email the invitation, and you also get a link you can send yourself. It works **once**, for **7 days**. Whoever opens it first can join, with any account, so send it only to the person it's for. You can withdraw it until it's used.

## What each role can do

| | Owner | Admin | Developer | Viewer | Billing |
| --- | --- | --- | --- | --- | --- |
| See usage | ✓ | ✓ | ✓ | ✓ | ✓ |
| See deployments, [scheduled jobs](/guides/scheduled-jobs/), logs, errors and analytics | ✓ | ✓ | ✓ | ✓ | |
| See the team's activity | ✓ | ✓ | ✓ | ✓ | |
| See the names of environment variables | ✓ | ✓ | ✓ | ✓ | |
| See and change their values | ✓ | ✓ | ✓ | | |
| Deploy, cancel and roll back | ✓ | ✓ | ✓ | | |
| Add, change, run and stop scheduled jobs | ✓ | ✓ | ✓ | | |
| Add, move and delete projects | ✓ | ✓ | | | |
| Change settings, domains and the monthly limit; pause an app | ✓ | ✓ | | | |
| Invite and remove people, change roles | ✓ | ✓ | | | |
| Make someone an owner, or change an owner | ✓ | | | | |
| Delete the team | ✓ | | | | |

A change of role applies at once. The same rules hold for the CLI and for tokens: a token never does more than its owner can, and [can be limited further](/cli/tokens/#what-a-token-can-do).

## See who did what

**Team → Activity** lists every change in the team, newest first: deployments and rollbacks, variables, domains, settings, projects and people. Each line says who did it, when, in which project, and with which token if it was one. Pushes, and what Celestack does by itself, such as stopping an app at its monthly limit, are there too.

Narrow it down by kind, person or project. **Download** saves what you're looking at as a CSV file, up to the newest 10,000 lines, with times in UTC.

- **Nobody can edit or remove a line**, not even an owner. Lines are kept for 30 days.
- **Values are never recorded.** A changed variable shows its name only, and a changed command shows that it changed, not what it says.
- Lines stay when a project is deleted or someone leaves. If a person deletes their account, their name is replaced with "Deleted account".
- Only owners and admins see the address an invitation went to.

Deleting a team deletes its activity. Your own sign-ins and tokens are under **Settings**, not here.

## Move a project

Open the project's **Settings → Team**, choose where it goes, and choose **Move project**. You must be an owner or admin on both sides. The app keeps running, with the same address, domains and variables. Who can open it here changes at once.

## Who connected a project

Each project remembers the person who connected it, shown under **Settings → Team**:

- **Pushes deploy only while that person can push to the repository.** If they lose access on GitHub, pushes stop deploying.
- Deployments count towards that person's [limits](/reference/limits/).

An owner or admin who can push to the repository can take this over with **Use my GitHub access**.

## Leave or remove someone

Under **Team**, choose **Remove** next to a person, or **Leave team** for yourself. They lose access at once. Projects they connected stay in the team: whoever removed them takes those over, or an owner if they left by themselves. For projects from GitHub, that person also needs push access to the repository, or pushes stop deploying.

A team always has at least one owner. Deleting a team needs its projects moved or deleted first.

## From the CLI

```sh
celestack teams                          # your teams and your role in each
celestack projects                       # projects of all your teams
celestack deploy --new shop --team Acme  # create a project in a team
```

Invite people and change roles in the dashboard.
