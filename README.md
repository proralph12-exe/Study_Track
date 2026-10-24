# StudyTrack

**COMP 425 | Rafael Ramirez and Ricardo Jimenez**

StudyTrack is a student assignment organizer with a proposed AI-assisted study planner. This repository includes milestone documentation and an early browser prototype. **The Milestone 3 diagrams describe the intended system, not features that are already running.**

## Run the current prototype

Open [`prototype/index.html`](prototype/index.html) in a browser. Add an assignment, then refresh to confirm that it remains available in the same browser via localStorage. If the browser blocks local storage on local files, use a simple local server (for example `python -m http.server 8000`) and navigate to `http://localhost:8000/prototype/`.

**Working:** Assignment cards, assignment-entry form, dashboard count, same-browser persistent assignments.

**Not built yet:** Editing, deleting, completion tracking, user authentication, cloud database/server, and AI study recommendations.

## Milestone documents

- [Milestone 1 proposal](docs/milestone-1/StudyTrack_Proposal.docx)
- [Milestone 2 SRS Markdown](docs/milestone-2/SRS.md) and [Word](docs/milestone-2/SRS.docx)
- [Milestone 3 PDF report](docs/milestone-3/Design_Report.pdf)
- [Milestone 3 Mermaid/Markdown report](docs/milestone-3/Design_Report.md)
- [Editable Mermaid diagram sources](diagrams/) (container, class, state, 4 sequences, ERD, deployment, AI pipeline)

## Mermaid diagrams

The Markdown reports contain fenced `mermaid` blocks rendered on GitHub. Corresponding `.mmd` sources are in [`diagrams/`](diagrams/). Maintain both as the design evolves.

## Submission setup

1. Upload the **contents of this folder** to a new GitHub repository (not the outer ZIP).
2. In `docs/milestone-3/Design_Report.md`, replace the repository placeholder with your actual GitHub link.
3. Add the link to the PDF title page if the instructor requires it there.
4. After committing, create the `milestone-3` Git tag/release in GitHub.
5. Confirm the final team-contribution details and diagram rendering.
