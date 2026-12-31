# Changelog

All notable changes to the Scaffald SDK will be documented in this file.

For complete release history, see [GitHub Releases](https://github.com/Unicorn/UNI-Construct/releases).

## Unreleased

### Added
- `backgroundChecks.getAuthorization`, `authorize` and `decline`: a worker reads an employer's background check request, then signs or declines it.
- `backgroundChecks.getCertification`, `organizationRemind` and `organizationCancel` for the employer who ordered it.
- `CheckAuthorizationRequest.wording` carries `electronic_consent` and state `notices`; `AuthorizeCheckParams` requires `states` and `report_copy`.
- `supabaseToken` accepts a promise: requests made while a session is being restored wait for its token instead of going out signed out.
- `restricted_states` on a request's package components, and on `DeclineCheckParams` to end a request that can't be used in the worker's state.

### Changed
- `RequestCheckParams.consent` is optional. An employer's order sends `certification` instead; the worker consents for themselves.

### Removed
- `skills.addUserSkill`, `skills.updateUserSkill` and `skills.removeUserSkill`. The api never served a working route for them; use the multi-taxonomy methods (`addSkillMultiTaxonomy` and friends) instead.
- `officeUsers.update`. Use `updateUserGeneral` and `updateUserEmployment`.

## [0.3.0] - 2026-02-12

### Added
- MIT License file for open-source distribution
- Semantic-release automation for version management
- Comprehensive release tooling and documentation

### Changed
- Version bump from 0.2.0 to 0.3.0 for public release preparation
- Enhanced package.json with semantic-release dependencies

### Features
- 34 fully implemented SDK resources (applications, jobs, teams, connections, profiles, workers, organizations, etc.)
- 731+ passing tests (97.2% test coverage)
- Full API key and OAuth 2.0 authentication support
- Comprehensive TypeScript type definitions
- Dual-format builds (CommonJS + ESM) with tree-shaking support
- React hooks for @tanstack/react-query integration
- Complete documentation (README, ARCHITECTURE, examples, guides)
- Working examples for Node.js, React, and browser environments

### Technical Details
- Build system: tsup with dual CJS/ESM output
- Test framework: Vitest with MSW for API mocking
- Type safety: Full TypeScript with strict mode
- Bundle size: Optimized with tree-shaking and source maps
- Dependencies: Minimal runtime deps (only zod)

## [0.2.0] - 2024-01-14

Initial development release with core SDK functionality.
