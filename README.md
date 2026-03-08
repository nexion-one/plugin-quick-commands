# Quick Commands

Plugin for [Nexion](https://nexion.one) that provides power-user keyboard shortcuts for common UI refresh operations.

## Shortcuts

| Shortcut | Command | Description |
|----------|---------|-------------|
| `Cmd+Shift+K` | `quickcommands.clear-terminal` | Clear the terminal |
| `Cmd+Shift+G` | `quickcommands.refresh-git` | Refresh the Git panel |
| `Cmd+Shift+F` | `quickcommands.refresh-finder` | Refresh the file explorer |

## How It Works

Each shortcut calls `nexion.app.refresh()` with the appropriate target to update the corresponding UI component, with no additional overhead.

## Permissions

- `filesystem.read`
