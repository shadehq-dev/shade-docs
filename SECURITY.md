# Security policy

## Reporting a vulnerability

Please report security vulnerabilities **privately**, never in a public issue, discussion or pull request.

Use GitHub's private vulnerability reporting: open the **Security** tab of the repository the issue is in and choose
**Report a vulnerability**. For SHADE itself that is
[`shadehq-dev/shade`](https://github.com/shadehq-dev/shade/security/advisories/new); for this repository (the documentation
and its site) `https://github.com/shadehq-dev/shade-docs/security/advisories/new`. Only the maintainers see the report.
Or email RG Digital at **security@rg-digital.dev**. Dutch or English, whichever you prefer. A running SHADE instance names
its own contact at `/.well-known/security.txt`.

Please include what is affected, how to reproduce it, and what an attacker could do with it, as you see it. We will
acknowledge the report, keep you informed while we look into it, and agree with you when the details are published.

## Scope

In scope for this repository: SHADE's code here, which is the documentation site (its configuration and
`markdown.ts`), and documentation that would lead someone to set SHADE up insecurely.

Vulnerabilities in SHADE's own code are in scope of [`shadehq-dev/shade`](https://github.com/shadehq-dev/shade/blob/main/SECURITY.md):
report them there. Third-party dependencies that SHADE does not make worse are best reported upstream.

## Status

SHADE is **pre-release**: it is not meant for production use yet, and there are no supported releases.

## Credit

If you wish, we credit you by name (or handle) in the advisory and the release notes for the fix. Tell us in your
report how you want to be credited, or that you prefer not to be.
