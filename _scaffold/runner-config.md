---
project: "PROJECT NAME"
project_path: /FILL_IN/path/to/this/project/
agents_path: /Users/jcmorales/Desktop/Experiments/TPB/downloads/
spec_pack: spec-pack/
feedback_folder: feedback/
run_log: run-log.md
schedule: "0 9 * * *"
builder_timeout: 15
buffer_threshold: 5
notify_on:
  - blocked
  - idea_ready
  - paused
---

# runner-config.md — [Project Name]

> Two things to fill in before this project is live:
> 1. `project` — the name of this project
> 2. `project_path` — the absolute path to this folder on your machine
>
> Everything else is pre-wired and ready to go.

## Path reference

- **agents_path** — points to TPB's downloads/ folder. Update only if you move the TPB folder.
- **project_path** — absolute path to this project folder. Get it by running `pwd` in Terminal from this folder.

## Schedule

Default is 9am daily. Adjust the cron expression if you want a different cadence.
Use https://crontab.guru to verify your expression.

Common schedules:
- Every day at 9am:    `"0 9 * * *"`
- Every day at 6am:    `"0 6 * * *"`
- Weekdays at 9am:     `"0 9 * * 1-5"`
- Every 6 hours:       `"0 */6 * * *"`

## Thresholds

- **builder_timeout** — minutes before an in-progress spec is flagged stalled. Default: 15.
- **buffer_threshold** — Runner calls Thinker.propose() when ready queue drops below this. Default: 5.
