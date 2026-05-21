-- database/migrations/001_roles_table.sql
-- Creates the roles table required by the users table

CREATE TABLE IF NOT EXISTS roles (
    id          SERIAL       PRIMARY KEY,
    name        VARCHAR(50)  UNIQUE NOT NULL,
    description VARCHAR(255) DEFAULT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at on every row change
CREATE OR REPLACE FUNCTION set_roles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER roles_updated_at
  BEFORE UPDATE ON roles
  FOR EACH ROW EXECUTE FUNCTION set_roles_updated_at();

-- Seed the basic system roles (Ensures ID 1 exists for your users default)
INSERT INTO roles (id, name, description) 
VALUES 
    (1, 'User', 'Standard student or academy client access'),
    (2, 'Instructor', 'Teacher or content creator access'),
    (3, 'Admin', 'Full administrative control over the academy platform')
ON CONFLICT (id) DO NOTHING;

-- Reset the serial sequence to continue properly after manual ID insertion
SELECT setval(pg_get_serial_sequence('roles', 'id'), COALESCE(MAX(id), 1)) FROM roles;