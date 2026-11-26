# pnpm Learning Session

Learn pnpm by working in this React + TypeScript + Vite project. The project already has a `pnpm-lock.yaml` (lockfile format 9) and package scripts, so you can begin with real package-manager behavior rather than a blank demo.

## Outcomes

By the end, you should be able to install reproducibly, explain how pnpm stores and links packages, manage dependencies and scripts, diagnose a dependency graph, and operate a small pnpm workspace in local development and CI.

## Topic Map

### Essential concepts

- **pnpm and Node versions:** install pnpm, check versions, and pin the package-manager version in `package.json` using `packageManager`; understand Corepack or the currently recommended pnpm version manager.
- **Project manifest:** `package.json`, package names, scripts, dependency specifiers, and the difference between declared ranges and resolved versions.
- **Install modes:** `pnpm install`, `pnpm install --frozen-lockfile`, production-only installs, and what changes when the manifest and lockfile disagree.
- **Lockfile:** the purpose of `pnpm-lock.yaml`, importer records, package snapshots, integrity data, reproducibility, and why it belongs in version control.
- **Installation layout:** pnpm's content-addressable store, hard links or reflinks where supported, symlinked `node_modules`, and strict dependency resolution. Understand why code should only import packages declared by its own project.
- **Dependency lifecycle:** `pnpm add`, `pnpm add -D`, `pnpm remove`, `pnpm update`, `pnpm outdated`, `pnpm list`, and `pnpm why`.
- **Package versions:** semver ranges (`^`, `~`, exact versions), dist-tags, peer dependencies, optional dependencies, platform-specific packages, and transitive dependencies.
- **Scripts and binaries:** `pnpm run`, script shorthand (`pnpm dev`), `pnpm exec` for local binaries, and `pnpm dlx` for temporary package commands.

### Important working concepts

- **Configuration:** project and user `.npmrc`, `pnpm config`, registry selection, environment variables, and keeping registry credentials out of source control.
- **Dependency resolution controls:** `overrides`, package extensions, `pnpm patch` / `pnpm patch-commit`, and when these are preferable to changing direct dependencies.
- **Security and install scripts:** `pnpm audit`, reviewing dependency changes, and the pnpm-version-specific policy for dependency build scripts. Approve only scripts you understand.
- **Caching and offline work:** store location, store pruning, `pnpm fetch`, and using the package store as a CI cache rather than treating `node_modules` as the canonical cache.
- **Migration:** importing an npm or Yarn lockfile, validating the resulting pnpm lockfile, and removing competing lockfiles only after the migration is verified.

### Workspace and release concepts

- **Workspaces:** `pnpm-workspace.yaml`, workspace package discovery, `workspace:` protocol, and local package linking.
- **Workspace commands:** recursive commands and filters for selecting a package, its dependencies, or dependents.
- **Shared dependency policy:** catalogs where supported by your pnpm version, peer dependency rules, and centralized overrides.
- **CI and deployment:** frozen-lockfile installs, cache keys, `pnpm deploy`, production dependency installation, and reproducible builds.
- **Publishing:** package metadata, access and registry settings, `pnpm publish`, versioning, and release tools such as Changesets for multi-package repos.

## Before You Begin

Run these from the project root:

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm run
```

If `pnpm` is unavailable, install it using the current official pnpm guidance for your Node.js version. For a team project, pin one exact pnpm version in the root `package.json` `packageManager` field and use a compatible version manager in local development and CI. Avoid guessing a version; agree on it with the project and verify the lockfile remains unchanged after installation.

## Practical Sessions

Each session is about 45-60 minutes. Use a short-lived Git branch if you want to keep the practice changes separate from your work.

### 1. Install, inspect, and reproduce

**Goal:** Understand the relationship between the manifest, lockfile, and installed packages.

1. Run the setup commands above. Note that `--frozen-lockfile` should install from the committed lockfile without silently updating it.
2. Compare the dependency ranges in `package.json` with the resolved versions under the root importer in `pnpm-lock.yaml`.
3. Inspect the direct dependency tree with `pnpm list --depth 0`, then inspect the pnpm store path with `pnpm store path`.
4. Run `pnpm install --frozen-lockfile` a second time and check `git diff -- pnpm-lock.yaml`.
5. In a disposable branch, change one dependency range in `package.json` without updating the lockfile. Run frozen install and observe the failure. Restore the manifest, then use a pnpm add/update command to make a valid manifest + lockfile change together.

**Checkpoint:** Explain why the lockfile is committed, why the store is not committed, and why a frozen install is useful in CI.

### 2. Add and remove a real app dependency

**Goal:** Practice dependency types and trace their effects.

1. Add `date-fns` as an app dependency with `pnpm add date-fns`.
2. Use it for a small feature in the app, such as displaying a formatted current date. Import it only from this project, where it is declared.
3. Run `pnpm list --depth 0`, `pnpm why date-fns`, `pnpm build`, and `pnpm lint`.
4. Remove it with `pnpm remove date-fns`, remove the feature code, and verify the manifest and lockfile no longer contain it.
5. Try adding a development tool with `pnpm add -D <package>` in a disposable branch. Compare its manifest section with a runtime dependency.

**Checkpoint:** Explain which dependencies belong in `dependencies` versus `devDependencies`, and what pnpm changes when a dependency is added or removed.

### 3. Scripts, binaries, and version updates

**Goal:** Run project tools through pnpm and understand safe updates.

1. Run the existing `dev`, `build`, `lint`, and `preview` scripts using `pnpm <script>` or `pnpm run <script>`.
2. Run `pnpm exec vite --version` to invoke the locally installed Vite binary. Compare with `pnpm dlx <package> --help` using a known, trusted CLI; `dlx` is temporary and does not add it to this app's manifest.
3. Inspect available updates with `pnpm outdated`. In a disposable branch, use the interactive update flow supported by your pnpm version, then review both `package.json` and `pnpm-lock.yaml`.
4. Run `pnpm audit` and review what it reports. Do not apply a blanket major-version update to make an audit report disappear.

**Checkpoint:** Explain the difference between `pnpm exec` and `pnpm dlx`, and why updates should be reviewed and tested.

### 4. Diagnose dependency resolution and configuration

**Goal:** Learn where packages come from and how pnpm resolves constraints.

1. Pick a package from `pnpm list --depth 0` and trace it with `pnpm why <package>`.
2. Find an installed package with a peer dependency and read the peer warning or dependency metadata. Explain the difference between a peer dependency and a regular dependency.
3. Inspect project configuration with `pnpm config list` and `pnpm config get registry`. Avoid printing or sharing credentials.
4. Read about pnpm's current build-script approval behavior for your installed major version. In a disposable project, observe how a dependency with an install script is handled before approving anything.
5. Explore `pnpm patch` and `pnpm patch-commit` with a disposable dependency if you need to understand how a maintained local patch is recorded.

**Checkpoint:** Know how to investigate a dependency warning before reaching for an override, patch, or configuration change.

### 5. Turn the app into a workspace

**Goal:** Share a local package and run only the affected projects.

1. Create a `pnpm-workspace.yaml` at the repository root with `packages/*` included. The root app remains a workspace project.
2. Create `packages/ui-kit` as a small private package with a name such as `@learning/ui-kit` and an exported React component.
3. Add it to the root app using the `workspace:` protocol, then import the component in the app. Confirm the lockfile records a local workspace link rather than a registry download.
4. Try `pnpm --filter vite-react-pnpm-sample-app run build`, `pnpm --filter @learning/ui-kit run <script>`, and `pnpm -r run <script>` after defining matching scripts.
5. Inspect `pnpm --help` for filter selectors that include a package's dependencies or dependents. Use them to run checks for the app and packages it relies on.

**Checkpoint:** Explain the workspace protocol, package filtering, and when recursive commands are useful. Keep this workspace conversion on a branch unless you want it to become part of the starter app.

### 6. Make installs CI-ready

**Goal:** Reproduce the local install in automated builds.

1. In CI, check out the repository, install the pinned pnpm version, set up the matching Node.js version, then run `pnpm install --frozen-lockfile`, `pnpm lint`, and `pnpm build`.
2. Cache pnpm's store using the CI provider's supported pnpm cache integration or a cache key based on the lockfile. Do not cache `node_modules` as the source of truth.
3. For a workspace, try `pnpm fetch` before an offline/frozen install, then review whether the CI setup actually benefits from it.
4. For a deployable workspace package, explore `pnpm deploy --filter <package> --prod` and inspect the output in a temporary directory. Deployment behavior and options can vary by pnpm version and workspace configuration.
5. Before merging, review the lockfile diff, run the same frozen install locally, and confirm the app's build and lint checks pass.

**Checkpoint:** Your CI install must fail clearly if the manifest and lockfile are out of sync, and must use the same pinned pnpm version as the project.

## Completion Checklist

- [ ] I can explain what pnpm-lock.yaml guarantees and what it does not guarantee.
- [ ] I can add, remove, inspect, and update dependencies without editing the lockfile by hand.
- [ ] I can use pnpm scripts, `exec`, `dlx`, and filters appropriately.
- [ ] I can explain pnpm's store and linked `node_modules` layout at a high level.
- [ ] I can diagnose a dependency or peer-dependency warning before changing resolution rules.
- [ ] I can set up a workspace dependency using `workspace:` and run targeted commands.
- [ ] I can configure CI with a pinned pnpm version and a frozen-lockfile install.
- [ ] I know not to commit registry secrets or approve unknown dependency scripts blindly.

## Quick Command Reference

| Need                            | Command                                |
| ------------------------------- | -------------------------------------- |
| Install from lockfile           | `pnpm install --frozen-lockfile`       |
| Add a runtime dependency        | `pnpm add <package>`                   |
| Add a development dependency    | `pnpm add -D <package>`                |
| Remove a dependency             | `pnpm remove <package>`                |
| List direct dependencies        | `pnpm list --depth 0`                  |
| Find why a package is installed | `pnpm why <package>`                   |
| See available updates           | `pnpm outdated`                        |
| Run a project script            | `pnpm <script>`                        |
| Run a local executable          | `pnpm exec <binary>`                   |
| Run a temporary CLI             | `pnpm dlx <package> <args>`            |
| See store location              | `pnpm store path`                      |
| Run a workspace package script  | `pnpm --filter <package> run <script>` |
| Run a script recursively        | `pnpm -r run <script>`                 |
