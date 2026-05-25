# New Project Setup

Two steps and this project is live.

---

## Step 1 — Fill in runner-config.md

Open `runner-config.md` and update two fields:

```
project: "Your Project Name"
project_path: /absolute/path/to/this/folder/
```

Get the path by opening Terminal, navigating to this folder, and running `pwd`.

Everything else is pre-wired. Adjust the schedule or thresholds if needed, otherwise leave them.

---

## Step 2 — Create the Scheduled Task in Claude

In Claude, create a new Scheduled Task with this prompt:

```
Load /Users/jcmorales/Desktop/Experiments/TPB/downloads/runner.md
and execute .run() against the project at [project_path].
```

Replace `[project_path]` with the value you set in Step 1.
Set the schedule to match the cron expression in runner-config.md (default: daily at 9am).

---

## You're live. Here's the flow from here:

1. **Start the idea** — load `thinker.md`, present your concept, call `.compile()` → produces `idea-kit/`
2. **Spec the work** — load `planner.md` + `idea-kit/`, run `.audit()` → `.strategize()` → `.compile()` → populates `spec-pack/` and `queue.md`
3. **Let it run** — the Scheduled Task fires daily, Runner picks up the next spec, Builder ships it
4. **Review + feedback** — check `run-log.md` each morning, drop `feedback.md` files in `feedback/` for anything that needs work
5. **Approve ideas** — when queue gets low, Runner triggers Thinker.propose() → review `idea-sheet.html`, approve what you want, hand to Planner

---

## File reference

| File / Folder | Who writes it | What it is |
|---|---|---|
| `idea-kit/` | Thinker | Creative brief and validation |
| `spec-pack/` | Planner | All spec docs for the project |
| `spec-pack/queue.md` | Planner | Single source of truth for project state |
| `feedback/` | JCM | Review notes on built artifacts |
| `runner-config.md` | JCM (once) | Project configuration |
| `run-log.md` | Runner | What happened on each cycle |

## Agent specs (global — do not copy)

All agent specs live in TPB and are shared across all projects:
```
/Users/jcmorales/Desktop/Experiments/TPB/downloads/
├── thinker.md
├── planner.md
├── builder.md
└── runner.md
```
