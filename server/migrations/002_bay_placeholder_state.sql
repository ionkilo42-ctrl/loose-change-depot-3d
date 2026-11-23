-- Record a reversible snapshot, then label the existing state without changing it.
-- Existing non-NULL current pointers remain selected; NULL means the system placeholder.
-- Serialize against shared bay mutations while the snapshot and labels are applied.
SELECT pg_advisory_xact_lock(7342001);

CREATE TABLE IF NOT EXISTS lcd_bay_assignment_backup_002 (
  bay_id text PRIMARY KEY,
  rev integer NOT NULL,
  seq bigint NOT NULL,
  current text,
  captured_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO lcd_bay_assignment_backup_002 (bay_id, rev, seq, current)
SELECT id, rev, seq, current FROM bays
ON CONFLICT (bay_id) DO NOTHING;

ALTER TABLE bays ADD COLUMN IF NOT EXISTS current_kind text;
UPDATE bays SET current_kind = CASE WHEN current IS NULL THEN 'placeholder' ELSE 'image' END;
ALTER TABLE bays ALTER COLUMN current_kind SET DEFAULT 'placeholder';
ALTER TABLE bays ALTER COLUMN current_kind SET NOT NULL;
-- The nullable `current` pointer remains the source of truth. Do not add a
-- constraint here: the previous live server omits current_kind from INSERTs
-- during a rolling deployment, and its writes must continue to succeed.
