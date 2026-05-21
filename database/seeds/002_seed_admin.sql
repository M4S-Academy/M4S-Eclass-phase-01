-- 002_seed_admin.sql
-- Seeds a default admin user (password: Admin@1234)
-- Change this password immediately after first login!

INSERT INTO users (username, email, password_hash, role_id)
VALUES (
  'admin',
  'admin@example.com',
  -- bcrypt hash of 'Admin@1234' with salt rounds = 12
  '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36ZlGqFB3OqHoaOjZSMbKdS',
  1
)
ON CONFLICT (email) DO NOTHING;
