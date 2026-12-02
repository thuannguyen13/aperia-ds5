# Components

## Refreshing a component from shadcn

`npx shadcn@latest add <name> --overwrite` writes to `components/ui/<name>.tsx`, the **wrong** location. Diff it against `components/ui/<name>/<name>.tsx`, update the correct file if it differs, keep every `// Aperia:` change, then delete the stray. Code Connect examples import via `import { X } from "aperia-ds5"`.
