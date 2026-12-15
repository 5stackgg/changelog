# Maintaining

`.github/workflows/changelog.yml` runs at 05:15 UTC, just after midnight Eastern. The Cloudflare Worker in `5stack-arc/scheduler` starts it, and retries 15, 60 and 180 minutes later if no run started, because GitHub's own schedule trigger started it 16 to 20 hours late in December 2026 and sometimes not at all. It summarizes the previous day's merged pull requests, midnight to midnight US Eastern, into `entries/<year>/<date>.md` and rebuilds the README from the latest 14 days. Days with nothing user-facing get no entry.

`feed/` is the same entries as JSON for the web app's changelog page: one file per month (`feed/2026-10.json`, newest day first) and `feed/index.json` listing the months, a hash of each month file, and the sections in use. Panels cache a month under its hash, so a redone day reaches them within about 15 minutes. Both are rebuilt from `entries/` on every run, so only the month that changed shows a diff.

Editing or deleting an entry by hand is fine: `.github/workflows/rebuild.yml` rebuilds `feed/` and the README on any push that touches `entries/`. `npm run rebuild` does the same locally.

To redo a day, run the workflow by hand with a `date`. It overwrites that day's entry. Days through 2026-11-28 were written on UTC days, so redoing one shifts its window by four or five hours and can repeat or lose changes from its neighbors.

## Sections

Each entry is grouped by the section of 5Stack it touches, such as Matchmaking, Tournaments, Utility or Self-hosting, so people can find what changed in the part they use. The sections, what each covers, and their order are in `scripts/areas.mjs`. The prompt, the format check, the README and the feed all read that list, and the web app's changelog page shows sections in the order `feed/index.json` gives.

An entry looks like this:

```md
Summary sentence.

## Matchmaking
- **New:** what changed.
- **Fixed:** what changed.
```

To add a section, add it to `scripts/areas.mjs` with what it covers. To rename one, also rename its headings in `entries/`, because a heading that isn't on the list is dropped along with its entries.

## What keeps private details out

1. Only the repositories in `REPOSITORIES` in `scripts/changelog.mjs` are read, and only pull requests merged into main. Bots are skipped, as is any pull request labeled `no-changelog` or `internal`.
2. Before Claude sees a pull request, `scripts/redact.mjs` strips links, emails, IPs, domains, issue references, code blocks, tables and code names, and redacts the blocklist.
3. The prompt says what never to write: code names, internal services, customers, and how a security problem worked. It also leaves out whatever `CHANGELOG_EMBARGO` describes.
4. Every output line is checked again. A line with a link, email, IP, domain, reference, handle, code name, token-like string or blocklisted term is deleted. The log shows how many lines were deleted and why, never their text, because the logs of this repository are public.
5. Lines outside the entry format (section headings from `scripts/areas.mjs` and `- **New:**`, `- **Improved:**` or `- **Fixed:**` bullets) are deleted too, so the README and the feed always show the same entries.

## Secrets

- `OPS_APP_KEY` (org secret) and `OPS_APP_CLIENT_ID` (org variable): the 5Stack Ops GitHub App. Each run mints a short-lived token limited to Pull requests: read and passes it to the script as `GH_READ_TOKEN`.
- No Claude API key. The workflow trades GitHub's OIDC token for a short-lived Claude token through workload identity federation: rule `changelog-main` and service account `5stack-changelog` (5stack workspace) on platform.claude.com. The rule only accepts `schedule` and `workflow_dispatch` runs on `main` of this repository, so pull requests and other branches can't call Claude.
- `CHANGELOG_BLOCKLIST` (optional): customer, panel and community names or domains, one per line or comma-separated. It is a secret so the list itself stays private.
- `CHANGELOG_EMBARGO` (optional): unannounced work to leave out of the changelog, described in plain words. The prompt tells Claude to skip every pull request about it. It is a secret because this repository is public. Delete the secret once the work is announced, then redo any days that should now mention it.

## Trying a day locally

```sh
GH_READ_TOKEN=$(gh auth token) node scripts/changelog.mjs --date 2026-10-29 --dry-run
```
