-- ============================================
-- EnterpriseConnect Database Schema
-- ============================================

DROP DATABASE IF EXISTS enterprise_connect;
CREATE DATABASE enterprise_connect;
USE enterprise_connect;

-- ============================================
-- USERS TABLE
-- ============================================

CREATE TABLE users (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    username VARCHAR(50) NOT NULL UNIQUE,

    email VARCHAR(100) NOT NULL UNIQUE,

    password VARCHAR(255) NOT NULL,

    profile_picture VARCHAR(255) DEFAULT NULL,

    status_message VARCHAR(255) DEFAULT 'Available',

    is_online BOOLEAN DEFAULT FALSE,

    last_seen DATETIME DEFAULT CURRENT_TIMESTAMP,

    role ENUM('USER','ADMIN') DEFAULT 'USER',

    is_active BOOLEAN DEFAULT TRUE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP

);

-- ============================================
-- CHAT GROUPS TABLE
-- ============================================

CREATE TABLE chat_groups (

    id INT AUTO_INCREMENT PRIMARY KEY,

    group_name VARCHAR(100) NOT NULL,

    group_icon VARCHAR(255),

    created_by INT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (created_by)
    REFERENCES users(id)
    ON DELETE CASCADE

);

-- ============================================
-- GROUP MEMBERS TABLE
-- ============================================

CREATE TABLE group_members (

    id INT AUTO_INCREMENT PRIMARY KEY,

    group_id INT NOT NULL,

    user_id INT NOT NULL,

    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (group_id)
    REFERENCES chat_groups(id)
    ON DELETE CASCADE,

    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    UNIQUE(group_id,user_id)

);

-- ============================================
-- MESSAGES TABLE
-- ============================================

CREATE TABLE messages (

    id INT AUTO_INCREMENT PRIMARY KEY,

    sender_id INT NOT NULL,

    receiver_id INT DEFAULT NULL,

    group_id INT DEFAULT NULL,

    message TEXT,

    file_url VARCHAR(255),

    message_type ENUM(
        'TEXT',
        'IMAGE',
        'PDF',
        'DOCUMENT',
        'VIDEO',
        'AUDIO',
        'ZIP'
    ) DEFAULT 'TEXT',

    status ENUM(
        'SENT',
        'DELIVERED',
        'READ'
    ) DEFAULT 'SENT',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(sender_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    FOREIGN KEY(receiver_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    FOREIGN KEY(group_id)
    REFERENCES chat_groups(id)
    ON DELETE CASCADE

);

-- ============================================
-- NOTIFICATIONS TABLE
-- ============================================

CREATE TABLE notifications (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    title VARCHAR(100),

    message VARCHAR(255),

    is_read BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
    REFERENCES users(id)
    ON DELETE CASCADE

);

-- ============================================
-- USER SESSIONS
-- (JWT / Login Tracking)
-- ============================================

CREATE TABLE user_sessions (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    token TEXT NOT NULL,

    ip_address VARCHAR(50),

    device VARCHAR(150),

    login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    expiry_time DATETIME,

    FOREIGN KEY(user_id)
    REFERENCES users(id)
    ON DELETE CASCADE

);

-- ============================================
-- FILE SHARING
-- ============================================

CREATE TABLE shared_files (

    id INT AUTO_INCREMENT PRIMARY KEY,

    sender_id INT NOT NULL,

    receiver_id INT DEFAULT NULL,

    group_id INT DEFAULT NULL,

    file_name VARCHAR(255),

    file_path VARCHAR(255),

    file_size BIGINT,

    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(sender_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    FOREIGN KEY(receiver_id)
    REFERENCES users(id)
    ON DELETE CASCADE,

    FOREIGN KEY(group_id)
    REFERENCES chat_groups(id)
    ON DELETE CASCADE

);

-- ============================================
-- INDEXES
-- ============================================

CREATE INDEX idx_users_email
ON users(email);

CREATE INDEX idx_users_username
ON users(username);

CREATE INDEX idx_messages_sender
ON messages(sender_id);

CREATE INDEX idx_messages_receiver
ON messages(receiver_id);

CREATE INDEX idx_messages_group
ON messages(group_id);

CREATE INDEX idx_notifications_user
ON notifications(user_id);

CREATE INDEX idx_group_members_user
ON group_members(user_id);

CREATE INDEX idx_group_members_group
ON group_members(group_id);

-- ============================================
-- SAMPLE ADMIN ACCOUNT
-- Password should be updated later through app
-- ============================================

INSERT INTO users
(
name,
username,
email,
password,
role
)
VALUES
(
'Administrator',
'admin',
'admin@enterpriseconnect.com',
'admin123',
'ADMIN'
);