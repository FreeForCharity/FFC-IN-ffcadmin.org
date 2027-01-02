# GitHub Actions Workflows

This repository uses multiple GitHub Actions workflows to ensure code quality, security, and automated deployment.

## ~~auto-sign-commits.yml~~ and ~~sign-commits.yml~~ - REMOVED

**These workflows have been removed.** The automatic GPG signing feature was attempted but ultimately failed due to persistent technical issues. See [FAILED_FEATURES.md](../../FAILED_FEATURES.md) for details.

## ci.yml - Continuous Integration

Runs automated tests and build verification on all pull requests and pushes to main branch.

### When it runs:

- On pull requests targeting `main` branch
- On pushes to `main` branch

### What it does:

**Test and Build Job:**

1. Checks out the code
2. Installs pnpm (version from the packageManager field, currently 10.34.5)
3. Sets up Node.js 24 with pnpm cache enabled
4. Installs dependencies with `pnpm install --frozen-lockfile`
5. Checks code formatting with `pnpm run format:check` (Prettier validation)
6. Runs linter with `pnpm run lint` (ESLint validation)
7. Builds the project with `pnpm run build` (Next.js build with TypeScript compilation)
8. Verifies build output directory is created
9. Validates critical files exist (index.html, .nojekyll, 404.html)
10. Runs tests with `pnpm test` (Jest test suite)

This workflow ensures that all code changes pass tests and build successfully before being merged. The pnpm cache significantly reduces CI time on subsequent runs.

### Order of Operations and Why It Matters

The CI steps run in a specific order to catch issues as early as possible:

1. **Format Check First**: Prettier validation runs before linting to ensure consistent code formatting. This catches style issues immediately.
2. **Lint Second**: ESLint runs after formatting to check code quality, best practices, and potential bugs.
3. **Build Third**: The Next.js build (including TypeScript compilation) runs after linting to catch type errors and build issues.
4. **Verify Fourth**: Build output validation ensures the static export is correct.
5. **Test Last**: Jest tests run after build to validate the generated output.

**Developer Workflow**: When developing locally, follow the same order:

```bash
pnpm run format        # Auto-fix formatting issues
pnpm run format:check  # Verify formatting (or skip if you ran format)
pnpm run lint          # Check code quality
pnpm run build         # Build the project
pnpm test              # Run tests
```

**Why format comes before lint**: Prettier and ESLint can conflict on style rules. Running format first ensures code style is consistent before ESLint checks other rules. The `eslint-config-prettier` package disables conflicting ESLint style rules.

## update-agent-board.yml - Agent work board data

Every hour at minute 11 UTC, reads issues and pull requests in the organization's public repositories and
replaces the one file on the `agent-board-live` branch. The [agent work
board](https://ffcadmin.org/agentic-os/board/) reads it from there. It opens no pull request and
uses only the built-in `GITHUB_TOKEN`. If a run fails, the page keeps the last reading and shows its
age.

## codeql.yml - Security Scanning

Runs GitHub's CodeQL engine to detect security vulnerabilities in the JavaScript/TypeScript code and the GitHub Actions workflows. It replaces CodeQL default setup, which must stay off in this repository because GitHub rejects this workflow's results while it is on.

### When it runs:

- On pull requests, as soon as they open and on every push
- In the merge queue
- On pushes to `main` branch
- Scheduled: Every Monday at 6:20 AM UTC

### What it does:

1. Checks out the code
2. Initializes CodeQL for each language (no build needed)
3. Performs security analysis
4. Uploads results to GitHub Security tab

### Required Permissions:

- `actions: read` - Read workflow information
- `contents: read` - Read repository contents
- `security-events: write` - Upload security scan results

This workflow helps identify security vulnerabilities early in the development process.

## deploy.yml - Production Deployment

Automatically builds and deploys the Next.js static site to GitHub Pages **after** CI and security checks complete successfully.

### When it runs:

- Triggered when **either** `CI - Build and Test` or `CodeQL Security Analysis` workflow completes on main
- The first step explicitly verifies that **both** workflows have succeeded before proceeding
- On manual trigger via `workflow_dispatch`

**Note:** While `workflow_run` triggers when any listed workflow completes, the deployment includes an explicit verification step using GitHub Actions API to ensure both CI and CodeQL workflows have completed successfully on the same commit before proceeding with deployment.

This ensures code is never deployed without passing all quality and security checks.

### Prerequisites

1. Enable GitHub Pages in repository settings:
   - Go to Settings > Pages
   - Set Source to "GitHub Actions"

2. No secrets or additional configuration needed - the workflow uses GitHub's built-in GITHUB_TOKEN with automatic permissions.

### Build Process

1. Checks out the code
2. Installs pnpm (version from the packageManager field, currently 10.34.5)
3. Sets up Node.js 24 with pnpm cache enabled
4. Installs dependencies with `pnpm install --frozen-lockfile`
5. Runs tests with `pnpm test` (validates build output and configuration)
6. Builds the site with `pnpm run build` (creates `out/` directory)
7. Uploads the `out/` directory as a build artifact (for Lighthouse workflow, retained for 1 day)
8. Uploads the `out/` directory as a Pages artifact (for GitHub Pages deployment)
9. Deploys to GitHub Pages

### Output

The workflow exports a fully static site compatible with GitHub Pages, including:

- `.nojekyll` file to prevent Jekyll processing
- Static HTML files for all routes
- Optimized JavaScript bundles
- SEO files (robots.txt, sitemap.xml)

## lighthouse.yml - Performance Auditing

Runs automated Lighthouse performance, accessibility, best practices, and SEO audits after successful deployments.

### When it runs:

- After successful completion of `Deploy to GitHub Pages` workflow on main
- On manual trigger via `workflow_dispatch`

### What it does:

**Lighthouse Audit Job:**

**When triggered by deployment workflow:**

1. Checks out the code
2. Downloads the build artifact from the deployment workflow (reuses already-built `out/` directory)
   - Uses `run_id` to download from the specific workflow run that triggered this workflow
   - Prevents "no artifacts found" errors by targeting the exact deployment run
3. Verifies the build output exists before proceeding
4. Installs Lighthouse CI globally
5. Runs Lighthouse audits on key pages (home, tech stack, documentation)
6. Each page is tested 3 times for consistent results
7. Checks if Lighthouse results were generated
8. Uploads results as GitHub artifacts (retained for 30 days)
   - Warns if no files are found instead of failing the workflow

**When manually triggered (`workflow_dispatch`):**

1. Checks out the code
2. Sets up Node.js and pnpm
3. Installs dependencies and builds the project
4. Installs Lighthouse CI globally
5. Runs Lighthouse audits on key pages (home, tech stack, documentation)
6. Each page is tested 3 times for consistent results
7. Uploads results as GitHub artifacts (retained for 30 days)

**Optimization:** When triggered by deployment, this workflow reuses the build output from the deployment workflow rather than rebuilding, saving CI/CD time and ensuring the exact deployed version is audited. Manual triggers build the project to ensure audits can run standalone.

### Configuration

**Location:** `lighthouserc.json`

**Audited Categories:**

- 🚀 **Performance**: Core Web Vitals, load times, optimization metrics
- ♿ **Accessibility**: WCAG compliance, ARIA attributes, color contrast
- 🏆 **Best Practices**: HTTPS, console errors, deprecated APIs
- 🔍 **SEO**: Meta tags, structured data, mobile-friendliness

**Minimum Scores:** 90% for all categories (warning mode only - doesn't fail builds)

### Viewing Results

1. Navigate to the [Actions tab](https://github.com/FreeForCharity/ffcadmin.org/actions)
2. Select the latest "Lighthouse CI" workflow run
3. Download the "lighthouse-results" artifact
4. Extract and open the HTML reports in a browser

### Benefits

- Proactive monitoring of site performance and quality
- Early detection of accessibility issues
- Validation of SEO optimizations
- Historical tracking without blocking deployments

**Note:** This workflow runs in "warn" mode - it provides informational reports but will not fail or block deployments. This ensures continuous monitoring without impeding the deployment process.

### Common Issues and Fixes

**Issue: "no artifacts found" when downloading build artifact**

- **Cause:** The deploy workflow runs multiple times due to workflow_run triggers from both CI and CodeQL workflows. The first run often skips building (waiting for all checks), so no artifacts are created. The lighthouse workflow was trying to download from the first (skipped) run instead of building its own artifact.
- **Fix:** Removed artifact download dependency. The lighthouse workflow now always builds its own artifact by checking out code, installing dependencies, and building the project. This ensures reliability regardless of deployment workflow timing or artifact retention.

**Issue: "No files were found with the provided path: .lighthouseci"**

- **Cause:** The `.lighthouseci` directory wasn't being created (Lighthouse CI didn't run) or was empty, but the workflow tried to upload it anyway. The initial fix using `hashFiles('.lighthouseci/**') != ''` didn't work correctly as the pattern might not match files at the root level of the directory.
- **Fix:** Removed the complex `hashFiles` conditional and instead use the built-in `if-no-files-found: warn` parameter of `actions/upload-artifact@v5`, which properly handles the case when no files exist. The step now runs with `if: success() || failure()` to always attempt upload, but gracefully warns if no files are found instead of failing.

**Issue: Workflow fails silently without clear error message**

- **Fix:** Added verification steps that check if build output exists and if Lighthouse results were generated, providing clear error messages for debugging

## update-sites-data.yml - Sites List Data Sync

Syncs the Sites List into this repo from the canonical, machine-generated copy.

> **Note:** the data is **generated in
> [`FreeForCharity/FFC-Cloudflare-Automation`](https://github.com/FreeForCharity/FFC-Cloudflare-Automation)**,
> which owns the WHMCS / Cloudflare / WPMUDEV export environments. That repo
> merges the three exports with the curated base list, runs per-domain health
> checks, computes the Work Tiers and volunteer-persona scores, and publishes
> `sites-list/sites_list.csv` + `sites_list.json`. This workflow only **consumes**
> those published files — it does not generate data and needs no secrets.

### When it runs:

- On manual trigger via `workflow_dispatch`
- Scheduled: Weekly on Mondays at 9:00 AM UTC (after the upstream generator)

### What it does:

1. Fetches the published `sites_list.csv` and `sites_list.json` from the
   `FFC-Cloudflare-Automation` `main` branch via public raw URL.
2. If a file is unavailable, warns and exits cleanly (no empty/failed runs).
3. If both files match what is already committed, exits cleanly without
   touching anything — in particular it does **not** rotate
   `docs/sites_list.prev.csv`, which would erase the page's changed-row markers.
4. Otherwise writes the new files. Only when the **CSV** changed does it first
   copy the outgoing `docs/sites_list.csv` to `docs/sites_list.prev.csv` — a
   JSON-only update keeps the existing diff.
5. Opens a pull request with the synced data.

### Output:

`docs/sites_list.csv` / `docs/sites_list.json`, consumed at build time by the
Sites List page (`/sites-list`) and its volunteer views (Migration / Maintenance
/ Development). See the upstream repo for the full column schema.

### Required Secrets:

- None. The source files are public and the PR is created with the default
  `GITHUB_TOKEN`.

## Workflow Summary

| Workflow              | Trigger                              | Purpose                         | Dependencies                |
| --------------------- | ------------------------------------ | ------------------------------- | --------------------------- |
| ci.yml                | PRs and pushes to main               | Run tests and verify builds     | None                        |
| codeql.yml            | PRs, pushes to main, and weekly      | Security vulnerability scanning | None                        |
| deploy.yml            | After CI and CodeQL complete on main | Deploy to GitHub Pages          | ci.yml, codeql-analysis.yml |
| lighthouse.yml        | After successful deployment on main  | Performance and quality audits  | deploy.yml                  |
| update-sites-data.yml | Manual trigger, weekly schedule      | Sync Sites List from upstream   | None (public raw fetch)     |

### Workflow Execution Order

When code is pushed to `main`:

1. **CI - Build and Test** and **CodeQL Security Analysis** run in parallel
2. When **either** workflow completes, **Deploy to GitHub Pages** is triggered
3. Deploy workflow's first step verifies **both** CI and CodeQL succeeded on the same commit
4. If verification passes, deployment proceeds; otherwise, deployment fails immediately
5. After successful deployment, **Lighthouse CI** runs to audit the deployed site

**Implementation Detail:** GitHub Actions `workflow_run` with multiple workflows triggers when any one completes. To ensure both workflows succeed before deployment, the deploy workflow includes an explicit API-based verification step that checks the status of both workflows on the current commit before proceeding.

This sequential execution ensures:

- Code is fully validated before deployment
- No broken code reaches production
- Security vulnerabilities are caught before deployment
- Performance and quality metrics are tracked after deployment

All workflows (except Lighthouse) must pass for pull requests to be merged into the main branch. Lighthouse runs post-deployment for monitoring and doesn't block deployments.
