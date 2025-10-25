-- SQL script to make the email column nullable in the users table
ALTER TABLE users MODIFY email VARCHAR(255) NULL;
