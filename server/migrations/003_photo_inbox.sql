-- Persistent private photo intake. Each upload is a standalone row so large batches
-- can be uploaded and retried one file at a time. The image bytes stay in private Blob.
CREATE TABLE IF NOT EXISTS photo_inbox (
  id          text PRIMARY KEY,
  blob_key    text NOT NULL,
  uploaded_at bigint NOT NULL,
  deleted_at  bigint,
  data        jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS photo_inbox_uploaded ON photo_inbox (uploaded_at DESC);
