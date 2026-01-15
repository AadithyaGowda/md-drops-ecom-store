/*
  # Add premium column to products table

  1. Changes
    - Add `premium` boolean column to products table with default false
    - Update existing products to have premium = false by default

  2. Security
    - No changes to RLS policies needed as this is just adding a column
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'products' AND column_name = 'premium'
  ) THEN
    ALTER TABLE products ADD COLUMN premium boolean DEFAULT false;
  END IF;
END $$;