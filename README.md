# ChronoUtilz

[![npm version](https://img.shields.io/npm/v/@mfuon2/chrono-utilz.svg)](https://www.npmjs.com/package/@mfuon2/chrono-utilz) [![Bundle size](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FMfuon2%2Fchrono-utilz%2Fmain%2Fdocs%2Fbundle-sizes.json&query=%24.summary.completeGzip&label=bundle%20size&suffix=%20gzip)](https://bundlephobia.com/package/@mfuon2/chrono-utilz) [![License](https://img.shields.io/npm/l/@mfuon2/chrono-utilz.svg)](LICENSE.md) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Mfuon2/chrono-utilz/badge)](https://scorecard.dev/viewer/?uri=github.com/Mfuon2/chrono-utilz) [![Socket](https://badge.socket.dev/npm/package/@mfuon2/chrono-utilz)](https://socket.dev/npm/package/@mfuon2/chrono-utilz)

Precise date utilities for JavaScript and TypeScript, from everyday calculations to business scheduling.

- Import individual functions with tree-shakeable ES modules and TypeScript declarations.
- Work with calendar arithmetic, timezones, recurring dates, working hours, and fiscal periods.
- Keep runtime dependencies at zero, with behavior checked across multiple timezones.

```bash
npm install @mfuon2/chrono-utilz
```

```typescript
import { addBusinessDays, formatDate } from '@mfuon2/chrono-utilz';

const deadline = addBusinessDays('2025-01-03', 3);
console.log(formatDate(deadline)); // 2025-01-08
```

[Documentation](https://chronoutilz.netlify.app/documentation) · [API reference](https://chronoutilz.netlify.app/api-docs) · [Playground](https://chronoutilz.netlify.app/playground)

Supports Node.js 22+ and modern browsers with `Intl`. [Upgrading from v2](https://github.com/Mfuon2/chrono-utilz/blob/main/docs/MIGRATION.md) · [Contributing](https://github.com/Mfuon2/chrono-utilz/blob/main/CONTRIBUTING.md) · [MIT license](LICENSE.md)
