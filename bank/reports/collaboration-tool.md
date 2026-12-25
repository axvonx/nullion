# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: project management, task management, issue tracker, issue tracking, collaboration, team chat, groupware, kanban, workspace.

## collaboration-tool

205 candidates; 147 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Teamwork ⚠ counts said npe | 0 | 135 | 210 | 0.80 | race | judge (override) | race | — |
| Linear | 0 | 161 | 1075 | 0.80 | npe | counts | npe | — |
| Workplace ⚠ counts said npe | 0 | 87 | 153 | 0.78 | race | judge (override) | race | — |
| Wire ⚠ counts said npe | 0 | 29 | 48 | 0.59 | race | judge (override) | race | — |
| Notion ⚠ counts said leak | 0 | 2 | 278 | 0.50 | off-by-one | judge (override) | off-by-one | — |
| Slack ⚠ counts said leak | 0 | 9 | 44 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| Jira ⚠ counts said leak | 0 | 10 | 35 | 0.48 | off-by-one | judge (override) | off-by-one | — |
| Shortcut | 0 | 5 | 54 | 0.46 | leak | counts | race | — |
| Flock | 0 | 13 | 12 | 0.43 | leak | counts | race | — |
| GitHub Issues | 0 | 3 | 44 | 0.41 | leak | counts | npe | — |
| Stride | 0 | 2 | 48 | 0.39 | leak | counts | race | — |
| Coda | 0 | 8 | 6 | 0.34 | leak | judge | leak | — |
| GitHub Projects | 0 | 2 | 24 | 0.34 | leak | counts | npe | — |
| Symphony | 0 | 4 | 9 | 0.32 | race | judge | race | — |
| Confluence ⚠ counts said race | 0 | 3 | 11 | 0.31 | npe | judge (override) | npe | — |
| Endeavour Software Project Management | 0 | 1 | 22 | 0.30 | race | counts | heisenbug | — |
| Microsoft Teams | 0 | 2 | 9 | 0.27 | off-by-one | judge | off-by-one | — |
| Hall | 0 | 4 | 4 | 0.26 | heisenbug | judge | heisenbug | — |
| SharePoint | 0 | 7 | 1 | 0.24 | npe | judge | npe | — |
| Miro | 0 | 2 | 5 | 0.23 | npe | judge | npe | — |
| Lotus Notes ⚠ counts said heisenbug | 0 | 10 | 0 | 0.21 | leak | judge (override) | leak | — |
| Lark | 0 | 2 | 3 | 0.20 | race | judge | race | — |
| BSCW | 0 | 8 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Taiga | 0 | 1 | 4 | 0.18 | race | judge | race | — |
| Citadel | 0 | 2 | 2 | 0.18 | heisenbug | judge | heisenbug | — |
| Asana | 0 | 3 | 1 | 0.18 | off-by-one | judge | off-by-one | — |
| Artemis | 0 | 2 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Microsoft Project | 0 | 2 | 1 | 0.15 | npe | judge | npe | — |
| Trello | 0 | 2 | 1 | 0.15 | off-by-one | judge | off-by-one | — |
| Kolab | 0 | 2 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Microsoft SharePoint Workspace | 0 | 1 | 2 | 0.14 | race | judge | race | — |
| Google Wave | 0 | 3 | 0 | 0.12 | race | judge | race | — |
| HCL Sametime | 0 | 3 | 0 | 0.12 | race | judge | race | — |
| Viva Engage | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| Microsoft Lync | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| Quill | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Gitter | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| Pyrus | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Monday.com | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| Meridian Prolog | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Nextcloud | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Azure DevOps | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| dotProject | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Freedcamp | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Primavera | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| ProjectLibre | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Trac | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| WorkPLAN | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| DingTalk | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Simple Groupware | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Podio | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| ProjeQtOr | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Zimbra | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Project Team Builder | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Easy Projects | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Easy8 | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Easynote | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Phabricator | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Spider Project | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Zulip | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| HCL Connections | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Mattermost | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Quip | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Pivotal Tracker | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Mingle | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Aconex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agilo for Trac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Airtable ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Any.do ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BigGantt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BigPicture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CEITON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Calligra Plan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clarizen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ClickUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Copper Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DynaRoad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| enQuire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FastTrack Schedule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Feng Office ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genius Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helix ALM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kanboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kune ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LibrePlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LiquidPlanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MacProject | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ManagePro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroPlanner X-Pert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Planner ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Milestones Professional ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OmniPlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Open Workbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenProj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenProject ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PHProjekt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PLANTA Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Planisware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Priority Matrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProWorkflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project KickStart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProjectManager.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProjectWise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RationalPlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redmine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sciforma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scoro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seavus Project Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ShotGrid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smartsheet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Streamtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaskJuggler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taskworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeamNote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Todoist ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tom's Planner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traction TeamPage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tuleap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twproject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UniPhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VPMi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| web2project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Workamajig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Workfront ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wrike ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wunderlist ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| YouTrack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Central Desktop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cybozu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EGroupware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eRoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GroupOffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HighQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Huddle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HumHub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Workplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LotusLive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Loop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Novell Vibe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oracle Beehive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocket.Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SAP StreamWork ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Tables ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tine 2.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Workvivo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyn.in ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mindquarry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phpGroupWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TigerConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SamePage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Basecamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Wekan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HipChat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Campfire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flowdock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GitLab issue boards ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Grove.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Horde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache Bloodhound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Assembla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Axosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConceptDraw Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FogBugz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Goalscape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP Project and Portfolio Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyperOffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RiskyProject ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proliance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Projector PSA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Projectplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Severa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeamDynamix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrackerSuite.Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windchill ProjectLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Workspace.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoho Projects ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TeamLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetaTeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICEFLO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Lotus QuickPlace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kopano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenGroupware.org ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOGo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loomio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PBworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open-Xchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Checkvist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnePager Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeamForge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiki Wiki CMS Groupware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BigTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FirstClass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Spaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hackpad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| O3Spaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unily ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 24SevenOffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roundup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache Allura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FusionForge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Jira (counts said leak, now off-by-one), Slack (counts said leak, now off-by-one), Teamwork (counts said npe, now race), Lotus Notes (counts said heisenbug, now leak), Notion (counts said leak, now off-by-one), Workplace (counts said npe, now race), Confluence (counts said race, now npe), Wire (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## collaboration-tool
_Name a project management or team task-tracking tool (e.g. a task board, issue tracker or team workspace)_

Works on my machine:
- [ ] Redmine
- [ ] Phabricator
- [ ] Lotus Notes
- [ ] Trac
- [ ] Basecamp
- [ ] Google Wave
- [ ] HipChat
- [ ] other: 

Bit Flip:
- [ ] MacProject
- [ ] BSCW
- [ ] TaskJuggler
- [ ] eRoom
- [ ] Grove.io
- [ ] Lotus QuickPlace
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 1 |
| filter | done | 173 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 31 |
| recall | failed | 71 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## collaboration-tool
_Name a project management or team task-tracking tool (e.g. a task board, issue tracker or team workspace)_

Works on my machine:
- [ ] Redmine
- [ ] Phabricator
- [ ] Lotus Notes
- [ ] Trac
- [ ] Basecamp
- [ ] Google Wave
- [ ] HipChat
- [ ] other: 

Bit Flip:
- [ ] MacProject
- [ ] BSCW
- [ ] TaskJuggler
- [ ] eRoom
- [ ] Grove.io
- [ ] Lotus QuickPlace
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 1 |
| filter | done | 173 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 31 |
| recall | failed | 33 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 11:43 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (49): nTask, GanttProject, Planview, Redbooth, Bitrix24, Hive, Paymo, Celoxis, Kantata, Project Online, Zenkit, Kanbanize, KanbanFlow, TickTick, Focalboard, Planka, Taskade, Nozbe, Kanbanchi, LeanKit, Fizzy, Vikunja, Restyaboard, Plane, Height, Gitea Issues, Zenhub, Rally, VersionOne, HacknPlan, Backlog, Jira Service Management, Sourcehut todo, Slite, Nuclino, Zoho Connect, Outline, AppFlowy, Cisco Webex Teams, Twist, Element, Ryver, Chanty, Glip, Zoho Cliq, Pumble, Convo, Troop Messenger, WeCom.
- Folded into an existing answer as an alias (1): Jira Work Management -> Jira.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/collaboration-tool.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: SOGo (Groupware centered on email, calendar and contacts; not project/task tracking or team chat. Source line stresses mail/calendar compatibility.).

## Pipeline report

Generated 2026-12-25 11:48 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/collaboration-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (MacProject; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 307, pass B kept 315 of 2181 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | head 36/45 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 130/130 (100%); 0 Inbox-only, 0 added to the Inbox; misses: Jira Software (design/recall/collaboration-tool-probe.md) |
| link coverage | PASS | 142/258 answers have an article (142 found now) (55%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 258 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | bug-tracker: 32/258 (12%) already score there, e.g. jira, azure devops, linear, redmine, shortcut; self-hosted-app: 30/258 (12%) already score there, e.g. redmine, mattermost, rocket.chat, nextcloud, kanboard |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 21 | 21 |
| Race condition | 54 | 54 |
| Heisenbug | 164 | 164 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 22 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/collaboration-tool.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: MacProject**: first: MacProject was an early Macintosh application that Apple published in 1985; Debra Willrett wrote it, and it was later sold as Claris MacProject.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: Google Wave: Strongest case it is normal: almost nobody types it sincerely as a task tracker, and it was a communication/collaboration tool rather than a project tracker; but its reputation as a famous flop is real and recognised, yet as an answer to this category it is a stretch (a wink at best, not the field's known in-joke for task tracking), so I would not bet the owner agrees; dropped.

Contenders:

- Bit Flip: Stride: cautionary: Atlassian launched Stride in 2017 to compete with Slack, then shut it down in 2019 after selling the intellectual property of Stride and HipChat to Slack, its rival.
- Works on my machine: Lotus Notes: Veterans type it to get a groan, given its long reputation as software people loved to hate, though some would still enter it sincerely.
- Works on my machine: Phabricator: Insiders type it to signal knowledge of Facebook-born engineering tooling, though its former users would also enter it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## collaboration-tool
_Name a project management or team task-tracking tool (e.g. a task board, issue tracker or team workspace)_

Works on my machine:
- [ ] Redmine
- [ ] Phabricator
- [ ] Lotus Notes
- [ ] Trac
- [ ] Basecamp
- [ ] Google Wave
- [ ] HipChat
- [ ] other: 

Bit Flip:
- [ ] MacProject
- [ ] BSCW
- [ ] TaskJuggler
- [ ] eRoom
- [ ] Grove.io
- [ ] Lotus QuickPlace
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 1 |
| filter | done | 173 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 47 |
| recall | done | 22 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |
