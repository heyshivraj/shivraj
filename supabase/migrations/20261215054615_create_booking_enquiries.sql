/*
# Create booking_enquiries table

1. New Tables
- `booking_enquiries` — stores enquiry submissions from the website contact form.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — person making the enquiry
  - `phone` (text, not null) — callback phone number
  - `event_type` (text, not null) — e.g. Wedding, Birthday, Anniversary
  - `event_date` (text, nullable) — preferred date as entered by the visitor
  - `message` (text, nullable) — free-form details about the event
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `booking_enquiries`.
- The site has no sign-in, so policies target `anon, authenticated`.
- INSERT-only access: visitors can submit enquiries but can never read or
  modify submissions. CHECK constraints validate the payload server-side.
- Grants: INSERT on the table to `anon, authenticated` only.
*/

CREATE TABLE IF NOT EXISTS booking_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(trim(name)) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (phone ~ '^[0-9+ -]{8,15}$'),
  event_type text NOT NULL CHECK (length(trim(event_type)) BETWEEN 2 AND 100),
  event_date text,
  message text CHECK (message IS NULL OR length(message) <= 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE booking_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, event_type, event_date, message)
  ON booking_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON booking_enquiries;
CREATE POLICY "Anyone can submit an enquiry"
ON booking_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
