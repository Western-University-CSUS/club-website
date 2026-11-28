# club-website
Our directory for the CSUS website
# CSUS Website

This repo is **csus.ca**: the club website and every project page under it, including Project Pinpoint at `csus.ca/projects/pinpoint`. Everything web-related lives here. The Pinpoint turret app (C++) has its own repo.

## How the repo is organized

```
csus-website/
├── client/                  # the website people see (React + Vite)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── club/        # Home, Events, Team, Portfolios, FAQ, Contact (Micah)
│   │   │   └── projects/    # Projects list + Pinpoint subpage (Alex, Oscar)
│   │   ├── components/      # shared pieces: Nav, Footer, Button, cards
│   │   ├── styles/          # tokens.css (colours, fonts, spacing) + global.css
│   │   └── api/             # small helpers that call the server
│   └── public/images/       # photos and logos
├── server/                  # the API (Python + FastAPI)
│   ├── app/
│   │   ├── main.py          # starts the app, includes the routes
│   │   ├── routes/          # one file per topic: site.py, events.py, ...
│   │   └── models.py        # the shape of our data (Pydantic)
│   ├── data/                # content files the API serves, until we add a database
│   └── requirements.txt
├── .github/
│   └── pull_request_template.md
├── vercel.json              # tells Vercel: /api/* goes to server, everything else to client
└── README.md
```

**How the two halves fit:** the `client` is the website itself. When it needs content (nav links, hero text, events, team), it asks the `server` at a `/api/...` address and gets back JSON. Both are hosted on **Vercel** as one project, and `vercel.json` decides which half answers each request:

```
browser ──> csus.ca/            ──> the website (client)
        ──> csus.ca/api/...     ──> the API (server)
```

The API runs as a **serverless function**. It starts up when a request comes in and can shut down between requests. Two consequences:

- **Nothing kept in memory survives between requests.** Store anything that needs to last in a file in the repo or in a database.
- **The server can't save files at runtime.** Content files in `server/data/` can be read, but changing them means a commit.

## Getting started

You need **Git**, **Node.js** (LTS version) and **Python 3.11+**.

```bash
git clone <repo URL>
cd csus-website
```

**Run the website** (terminal 1):

```bash
cd client
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

**Run the API** (terminal 2):

```bash
cd server
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API runs at http://localhost:8000. Visit http://localhost:8000/docs to see and try every endpoint.

**Or run both the way Vercel does** (optional, needs the Vercel CLI and access to the project):

```bash
npm install -g vercel
vercel dev
```

## How we work

We track all work as **GitHub Issues**. Every change goes through a **pull request (PR)** that Jasmine reviews before it merges. Nobody pushes straight to `main`.

### 1. Pick up an issue

- Open the **Issues** tab and find one assigned to you, or ask in the team chat before taking an unassigned one.
- Assign yourself so nobody doubles up.
- Read the issue's **Done when** list. That's what your PR has to show.

### 2. Make a branch for it

Always start from the latest `main`:

```bash
git checkout main
git pull
git checkout -b feat/12-nav-api
```

Name branches `type/issue-number-short-description`:

| Type | Use it for |
|---|---|
| `feat` | something new |
| `fix` | a bug |
| `docs` | README or comments only |
| `chore` | setup, config, dependencies |

One issue per branch. If you find a second problem, open a new issue for it.

### 3. Commit as you go

Small commits with clear messages, ending in the issue number:

```bash
git add .
git commit -m "Add GET /api/nav endpoint (#12)"
```

Keeping up with `main` while you work:

```bash
git pull origin main
```

### 4. Push and open a pull request

```bash
git push -u origin feat/12-nav-api
```

GitHub will show a **Compare & pull request** button. In the PR:

- **Title:** what it does, e.g. "Add nav and hero content endpoints"
- **Description:** fill in the template, and write `Closes #12` so the issue closes when the PR merges
- **Reviewer:** request a review from Jasmine (`scanadens`)
- **Screenshot or example output:** include one if anything visible or testable changed

A minute or two after you open the PR, Vercel comments with a **preview link**: a live copy of the site with your changes. Click through it yourself before asking for review, and check that the API endpoints you touched still respond.

### 5. Respond to review

- Jasmine will approve, comment, or request changes.
- Make fixes on the **same branch** and push again. The PR updates by itself.
- Reply to each comment so it's clear what you changed.

### 6. Merge

Once approved, Jasmine merges it (squash merge, so `main` gets one clean commit per PR) and the branch is deleted. Pull `main` before you start your next issue.

## Team rules

- **`main` always works.** Merges to `main` deploy to the live site, so never merge something half-done.
- **Small PRs.** A PR someone can review in 15 minutes gets reviewed today. A huge one waits.
- **Stuck for an hour? Ask.** Post in the team chat with what you tried. That's part of the job, not a failure.
- **No secrets in code.** Passwords and API tokens go in Vercel's environment variables, or a local `.env` file for development, which is already in `.gitignore`.

## Who owns what

| Area | Owner |
|---|---|
| `client/src/pages/club/` | Micah |
| `client/src/pages/projects/` | Alex, Oscar |
| `server/` | Alex, Oscar |
| Vercel project, domain, reviews | Jasmine |

Owning an area means you're the go-to person for it, not the only person allowed in it. Touching someone else's area is fine; mention them in the PR.

## Words you'll see

| Term | Meaning |
|---|---|
| **Issue** | one task, with a description and a "done when" list |
| **Branch** | your own copy of the code to work on without affecting anyone else |
| **Pull request (PR)** | a request to merge your branch into `main`, where it gets reviewed |
| **Review** | someone reads your changes and approves them or asks for fixes |
| **Merge** | your changes become part of `main` |
| **API / endpoint** | an address on the server that returns data, like `/api/nav` |
| **Pydantic model** | a Python class describing the shape of some data; FastAPI uses it to check data coming in and going out |
| **Preview deployment** | the temporary live copy of the site Vercel builds for every PR |