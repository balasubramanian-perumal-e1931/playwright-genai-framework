# Upgrade Guide

## Framework versioning

The template version is tracked in `package.json` under `frameworkVersion`.

## Quarterly Playwright upgrade

1. Check [Playwright release notes](https://playwright.dev/docs/release-notes)
2. Update `@playwright/test` in `package.json`
3. Run `npm ci && npx playwright install --with-deps`
4. Run full suite: `npm test`
5. Update `frameworkVersion` and document breaking changes here

## Migrating team repos

When a new template version is released:

1. Compare diff between template tags
2. Merge changes into `lib/` and `config/playwright/` carefully
3. Keep team-specific files: `tests/`, `pages/`, `locators/`, `test-data/`, `config/env/`
4. Run smoke suite before merging to main

## Node.js

Minimum Node version is defined in `package.json` `engines`. Upgrade Node LTS annually.

## Breaking change log

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-06-07 | Initial framework template |
