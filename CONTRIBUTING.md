# Contributing to stackflow-next

Bug reports, fixes, docs and small features are welcome.

## Before you start

Small fixes need no issue. For a larger change, open an issue or a draft pull request first so we can agree on the approach before you spend time on it.

## Set up

Use Node.js 20 or newer.

```bash
git clone https://github.com/<your-account>/stackflow-next.git
cd stackflow-next
npm ci
```

## Check your change

Run the same checks the pull request runs:

```bash
npm ci
npm run check
npm test
npm run build
```

## Open a pull request

- Branch from `main` and keep one topic per pull request.
- Say what changed and how you checked it. Add or update tests when behavior changes.
- Pull requests run the checks above and a short public-text check (no secrets or personal paths in added lines). A maintainer reviews and merges.
