# Contributing

## Branches and pull requests

- Release lines are `epic/<CODENAME>`; the default branch (now `epic/RAAS`) is the current line.
  `epic/*` branches are protected: changes land only through a pull request with one approval,
  merged with a merge commit. Do not force-push them.
- Branch from the epic branch you target: `feat/…`, `fix/…`, `bug/…`, `doc/…`, ideally with the
  Jira key (`fix/live_seek_RED5DEV-1234`).
- Commit and PR titles: Jira key plus an imperative summary, e.g.
  `RED5DEV-1234: Fix live seek cleanup`. Add a body when the change is not obvious: what and why.
- Fill in the sections of `.github/pull_request_template.md`.
- Label emergency fixes `hotfix`. They still need a review and passing checks.

## Checks

Every pull request to an `epic/**` branch runs these GitHub Actions jobs. All must pass.

| Job             | What it runs                                                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `ci-typescript` | `npm ci`, `npm run check:license-headers`, `npm run build` (`tsc` + `vite build`) on Node 22                                            |
| `ci-yaml`       | `yamllint` with `.yamllint.yml`                                                                                                         |
| `ci-actionlint` | `actionlint` on the workflows                                                                                                           |
| `sast-trivy`    | `trivy fs` dependency (dev dependencies included), misconfiguration and secret scan, HIGH and CRITICAL, baseline in `.trivyignore.yaml` |
| `sast-gitleaks` | `gitleaks` on the commits of the pull request                                                                                           |

Run them locally before you push:

```bash
npm ci --ignore-scripts
npm run check:license-headers && npm run build
pipx run yamllint==1.38.0 .
docker run --rm -v "$PWD:/repo" -w /repo rhysd/actionlint:1.7.12
docker run --rm -v "$PWD:/repo" -w /repo aquasec/trivy:0.77.0 fs --scanners vuln,misconfig,secret --severity HIGH,CRITICAL --include-dev-deps --ignorefile .trivyignore.yaml --skip-dirs node_modules --skip-dirs dist .
docker run --rm -v "$PWD:/repo" -w /repo zricethezav/gitleaks:v8.30.1 git --log-opts="origin/epic/RAAS..HEAD" /repo
```

`npm run lint` and `npm run format` are not part of CI yet; run them on the files you change.

## Content rules

- Never commit secrets, credentials, tokens or `.env` files, and no real Stream Manager hosts in
  examples or settings defaults.
- No internal links, customer names or environment details in code, docs, commit messages or pull
  request text.
