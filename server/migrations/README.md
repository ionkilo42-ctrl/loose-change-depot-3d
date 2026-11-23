# Bay placeholder migration

Migration `002_bay_placeholder_state.sql` snapshots existing bay assignments and
adds `bays.current_kind`. It labels existing non-NULL version pointers as `image`
and NULL pointers as `placeholder`; it does not change current pointers, revision
rows, or image blobs. The nullable `current` pointer remains authoritative. The
additive column has a default and no consistency constraint, so the currently
deployed server can keep writing during rollout. The snapshot stays in
`lcd_bay_assignment_backup_002`.

To roll back the schema, first roll back the application, then run
`rollback/002_bay_placeholder_state.sql`, then remove
`002_bay_placeholder_state.sql` from `lcd_migrations` before running the normal
migrator again. The rollback leaves the snapshot table intact and does not replace
any current assignment, so selections made after the migration are preserved.

Migration `003_photo_inbox.sql` adds the private intake index for unassigned store
photos. The photo bytes remain in the existing private Blob store; this table keeps
only each image's content key and sorting metadata. Apply it before deploying the
inbox-enabled server.
