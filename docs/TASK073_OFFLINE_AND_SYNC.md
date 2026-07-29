# Task 073 — Offline Mission Downloads, Local Cache, and Sync Queue

## Implemented

- Local mission package cache
- Cached mission index
- Mission removal and full cache clearing
- Mission download source contract
- Network reachability detection
- Durable offline synchronization queue
- Retry attempts with exponential backoff
- Offline-first mission progress writes
- Conflict detection and resolution
- Mission progress merge strategy
- Local-wins and remote-wins resolution
- Sync metadata and last successful sync
- Offline status summary
- Offline settings screen
- Server sync receipt foundation
- Row-level security
- Automated validation

## Offline-first behavior

When mission progress cannot be written online:

1. The progress payload is saved into the local queue.
2. The learner can continue using the application.
3. The sync engine retries when internet access returns.
4. Failed operations use exponential backoff.
5. Progress conflicts preserve completion, highest score, and highest XP.
6. Successful operations are removed from the local queue.
