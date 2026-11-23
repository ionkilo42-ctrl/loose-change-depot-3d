-- Reverses migration 002's schema change. It does not rewrite current assignments:
-- migration 002 never changed them, and live changes made since then must be kept.
-- Keep lcd_bay_assignment_backup_002 for review or manual recovery.
ALTER TABLE bays DROP CONSTRAINT IF EXISTS bays_current_kind_consistent;
ALTER TABLE bays DROP COLUMN IF EXISTS current_kind;
