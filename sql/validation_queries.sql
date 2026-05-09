-- Get all users
SELECT * FROM users;

-- Verify created user
SELECT * FROM users
WHERE email = 'hassan@test.com';

-- Verify updated user
SELECT * FROM users
WHERE id = 1;

-- Verify deleted user
SELECT * FROM users
WHERE id = 2;

-- Check duplicate email
SELECT COUNT(*)
FROM users
WHERE email = 'ali@test.com';

-- Verify invalid data not inserted
SELECT * FROM users
WHERE age < 0;