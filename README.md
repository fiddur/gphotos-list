# gphotos-list

List photo URLs from a shared Google Photos album, sorted by recently added.

## Install

Requires Node 22 and pnpm.

```bash
pnpm install
pnpm build
```

## Usage

```bash
pnpm start <album-url> [options]
# or, after building:
node dist/cli.js <album-url> [options]
```

`<album-url>` is the share link of a Google Photos album.

| Option           | Description                               |
| ---------------- | ----------------------------------------- |
| `--json`         | Output as JSON                            |
| `--urls`         | Output only URLs (one per line)           |
| `--limit <n>`    | Limit to the n most recent photos         |
| `--oldest-first` | Sort oldest first instead of newest first |
| `--help`         | Show help                                 |

## Development

```bash
pnpm fix    # prettier + eslint --fix
pnpm check  # typecheck + lint
pnpm test   # vitest
```

## License

MIT
