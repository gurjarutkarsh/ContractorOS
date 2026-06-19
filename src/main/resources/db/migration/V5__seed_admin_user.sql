INSERT INTO users (email, password_hash, role, created_at)
VALUES (
    'admin@contractoros.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lsey',
    'ADMIN',
    now()
);
