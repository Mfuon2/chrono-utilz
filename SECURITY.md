# Security policy

## Supported versions

Only the latest 3.x release receives security fixes.

## Reporting a vulnerability

Please report vulnerabilities privately through
[GitHub security advisories](https://github.com/Mfuon2/chrono-utilz/security/advisories/new),
not in public issues. You will get a reply within 7 days.

## How releases are protected

- The package has no runtime dependencies and no install scripts.
- Published JavaScript is readable (not minified), so its contents can be audited.
- Releases are built and published only by the `Verify and release` workflow through npm
  trusted publishing, with signed [provenance](https://docs.npmjs.com/generating-provenance-statements).
  Verify an install with `npm audit signatures`.
- Publishing requires a signed `v*` tag on `main`, a passing verification run and manual
  approval of the `npm-publish` environment.
- CI installs dependencies with `--ignore-scripts`, checks their registry signatures and
  uses GitHub Actions pinned to commit SHAs.
