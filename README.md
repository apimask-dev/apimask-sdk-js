# @apimask/sdk

Official JavaScript / TypeScript SDK for [ApiMask](https://apimask.dev).

> **Status:** Phase 0 — scaffolding. Resource methods are stubbed and not yet implemented.

## Install

```bash
npm install @apimask/sdk
```

## Usage

```typescript
import { ApiMask } from "@apimask/sdk";

const client = new ApiMask({ apiKey: process.env.APIMASK_API_KEY });

const result = await client.resume.analyze({ resumeText: "..." });
const notes = await client.appstore.releaseNotes({ diff: "..." });
```

Works in Node.js 18+ and modern browsers. Ships ESM + CJS with type definitions.

## Development

```bash
npm install
npm run build      # tsup -> dist (esm + cjs + .d.ts)
npm run type-check
npm test
```

## License

MIT © 2026 ApiMask
