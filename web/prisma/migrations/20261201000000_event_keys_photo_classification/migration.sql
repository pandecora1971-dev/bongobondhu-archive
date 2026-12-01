-- Stable keys for timeline events, and archival metadata for photos (additive; no data is changed)
ALTER TABLE "TimelineEvent" ADD COLUMN "key" VARCHAR(80);
CREATE UNIQUE INDEX "TimelineEvent_key_key" ON "TimelineEvent"("key");
ALTER TABLE "MediaAsset" ADD COLUMN "photoDate" VARCHAR(100);
ALTER TABLE "MediaAsset" ADD COLUMN "classification" VARCHAR(20);
