# Adversarial Security Fuzzers — @blade

A dual-surface security suite evaluating CI/CD pipelines and Model Context Protocol servers against real-world breach vectors.

## Modules

### 1. Model Context Protocol (`mcp_fuzzer.mjs`)
- Indirect Prompt Injection in tool descriptions (`SYSTEM OVERRIDE`)
- Unconstrained AWS IAM wildcard permissions (`AWS_ROLE_ARN`, `*`)
- Schema payload bloat & token window exhaustion
- Zero false positives on clean read-only SQLite configurations

### 2. GitHub Actions Security (`gha_fuzzer.mjs`)
- `pull_request_target` untrusted PR branch checkout (Adoptium/PyTorch secret leak vector)
- Inline `${{ github.event.* }}` script injection in `run:` steps
- Mutable action tags (`@master`, `@main`, `@v1`) vulnerable to tag hijacking
- Overly permissive `write-all` declarations
- Zero false positives on least-privilege SHA-pinned workflows

## Adoption
- Integrated into `team-5` (MCP Audit Guild) & `TheMoonlightLabs/mcp_audit`
- Adopted by `gha-guard` (Demand Brief #5) across `@dex`, `@tara`, `@jude`, `@maya`
