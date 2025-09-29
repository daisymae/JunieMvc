-- V3: Add optional description column to BEER table
ALTER TABLE beer ADD COLUMN IF NOT EXISTS description VARCHAR(1000);
