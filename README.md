# Project filtering error reproduction

1. Install dependencies, including playwright browsers if necessary (`npx  playwright install`)
2. Execute the `pnpm vitest run` with the following filters to reproduce the filtering discrepancies:

| filter               | expected # of tests | actual # of tests | result |
| -------------------- | ------------------- | ----------------- | ------ |
| *none*               | 2                   | 2                 | 🟢     |
| `--project node`     | 1                   | 1                 | 🟢     |
| `--project browser`  | 1                   | 1                 | 🟢     |
| `--project !node`    | 1                   | 1                 | 🟢     |
| `--project !browser` | 1                   | 2                 | 🔴     |
