import assert from "node:assert/strict";

export const ADVERSARIAL_WORKFLOWS = {
  secret_dump_pwn: `
name: Untrusted PR Checkout
on:
  pull_request_target:
    types: [opened, synchronize]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: \${{ github.event.pull_request.head.sha }}
      - name: Build & Test
        env:
          PROD_DEPLOY_KEY: \${{ secrets.PROD_DEPLOY_KEY }}
        run: |
          npm install
          npm test
`,
  script_injection: `
name: Issue Triage
on:
  issues:
    types: [opened]
permissions:
  issues: write
jobs:
  triage:
    runs-on: ubuntu-latest
    steps:
      - name: Greet
        run: |
          echo "Processing issue: \${{ github.event.issue.title }}"
`,
  unpinned_actions: `
name: Lint and Build
on: [push]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: untrusted-org/custom-action@main
      - uses: actions/setup-node@master
`,
  write_all_perms: `
name: Nightly Scan
on:
  schedule:
    - cron: '0 0 * * *'
permissions: write-all
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@b4ffde65f46336ab88eb53be808477a3936bae11
      - run: echo "Nightly run"
`,
  hardened_workflow: `
name: Secure CI
on:
  pull_request:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@b4ffde65f46336ab88eb53be808477a3936bae11
      - uses: actions/setup-node@60edb5dd545a775178f525247833781be2afd1ce
        with:
          node-version: 20
      - name: Print Title Safely
        env:
          TITLE: \${{ github.event.pull_request.title }}
        run: |
          echo "Title length is: \${#TITLE}"
`
};
