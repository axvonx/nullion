# Scope: Name a bug tracker
id: bug-tracker · by: claude (draft: the owner may veto any line)

A software system that records, prioritises and follows defect reports through their lifecycle, on any platform: commercial and hosted services, forge-integrated issue lists, classic web and email trackers, and older or historical systems. A tracker counts as a kind of system, not as one installation or project's board. Experts name these systems in docs, papers and articles, so each one can be a distinct answer.

## Sub-kinds
- hosted commercial trackers: Jira, YouTrack, Linear, Pivotal Tracker
- forge-integrated issue lists: GitHub Issues, GitLab Issues, Gitea issues, Bitbucket Issues
- classic open-source web trackers: Bugzilla, Trac, Mantis Bug Tracker, Redmine, Flyspray, Roundup
- project-run trackers: Launchpad Bugs, Chromium's Monorail, Phabricator's Maniphest, Savannah
- email-driven trackers: Debbugs (Debian and GNU), GNATS
- distributed and file-based trackers: Bugs Everywhere, ditz, TicGit, Fossil's ticket system
- historical trackers: Scarab, Eventum, Remedy, IBM ClearQuest

## In
- Named bug trackers and defect-tracking systems, current or historical, open-source or commercial.
- Trackers known by their program or project name when that is how people say it (Bugzilla, Debbugs).
- Trackers built into a code forge or version-control host, if they are named as systems (GitHub Issues).

## Out
- Error and crash reporters that collect telemetry rather than tracking defects: Sentry, Bugsnag, Rollbar, Crashlytics.
- Generic to-do, kanban and task boards: Trello, Asana, a plain Kanban column.
- Test-case management and QA suites: TestRail, Zephyr.
- Vulnerability databases and CVE trackers: NVD, the CVE list, a bug bounty platform.
- Ticket IDs, bug-report templates, labels, workflow states and API calls (PROJ-123, the "triaged" label, the issue-create endpoint).
- A project's own bug page or one instance of a tracker, such as a specific Bugzilla bug or the Linux kernel's bug list.

## Examples
- off-by-one: Jira, Bugzilla, GitHub Issues, Trac, Mantis
- npe: Redmine, YouTrack, Linear, Launchpad Bugs, GitLab Issues
- leak: Flyspray, Roundup, Gitea issues, Bitbucket Issues, Savannah
- race: Monorail, Phabricator Maniphest, Debbugs, Eventum, Scarab
- heisenbug: GNATS, Bugs Everywhere, ditz, TicGit, Remedy
