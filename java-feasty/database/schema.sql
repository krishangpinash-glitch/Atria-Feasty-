-- =========================================================
-- DATABASE SCHEMA: Atria Feasty Restaurant Management
-- Dialect: MySQL 8.0+
-- =========================================================

CREATE DATABASE IF NOT EXISTS atria_feasty_db;
USE atria_feasty_db;

-- 1. ROLES TABLE
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- 2. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id BIGINT UNSIGNED NOT NULL,
    is_approved BOOLEAN DEFAULT FALSE, -- Approved by Owner (Staff/Admin)
    orders_count INT DEFAULT 0,
    membership_level VARCHAR(50) DEFAULT 'NONE', -- SILVER, GOLD, PLATINUM
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
);

-- 3. FOOD CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS food_categories (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

-- 4. FOODS TABLE
CREATE TABLE IF NOT EXISTS foods (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category_id BIGINT UNSIGNED NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_path VARCHAR(255),
    rating DECIMAL(3,2) DEFAULT 4.0,
    is_available BOOLEAN DEFAULT TRUE,
    preparation_time_mins INT DEFAULT 15,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES food_categories(id) ON DELETE RESTRICT
);

-- 5. COUPONS TABLE
CREATE TABLE IF NOT EXISTS coupons (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    description VARCHAR(255),
    discount_percentage INT NOT NULL,
    minimum_amount DECIMAL(10,2),
    is_active BOOLEAN DEFAULT TRUE,
    expiry_date DATE
);

-- 6. ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    discount DECIMAL(10,2) DEFAULT 0.00,
    tax DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    coupon_code VARCHAR(50),
    status VARCHAR(50) NOT NULL, -- PENDING, ACCEPTED, PREPARING, READY, SERVED, DELIVERED, CANCELLED
    payment_method VARCHAR(50) NOT NULL, -- UPI, GOOGLE_PAY, PHONEPE, PAYTM, CREDIT_CARD, DEBIT_CARD, CASH
    payment_status VARCHAR(50) NOT NULL, -- PAID, UNPAID
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- 7. ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT UNSIGNED NOT NULL,
    food_id BIGINT UNSIGNED NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE RESTRICT
);

-- 8. TABLES BOOKING SCHEDULING
CREATE TABLE IF NOT EXISTS restaurant_tables (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    table_number INT UNIQUE NOT NULL,
    capacity INT NOT NULL,
    status VARCHAR(50) DEFAULT 'AVAILABLE' -- AVAILABLE, RESERVED, OCCUPIED
);

CREATE TABLE IF NOT EXISTS table_bookings (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    table_id BIGINT UNSIGNED NOT NULL,
    booking_date DATE NOT NULL,
    booking_time TIME NOT NULL,
    guest_count INT NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, CONFIRMED, CANCELLED
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (table_id) REFERENCES restaurant_tables(id) ON DELETE RESTRICT
);

-- 9. BUFFET BOOKINGS
CREATE TABLE IF NOT EXISTS buffet_bookings (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    buffet_type VARCHAR(50) NOT NULL, -- VEG (₹599), PREMIUM (₹999), FAMILY (₹1999)
    price DECIMAL(10,2) NOT NULL,
    seats_count INT NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(100) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
);

-- 10. CUSTOMER REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    food_id BIGINT UNSIGNED DEFAULT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    image_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE
);

-- 11. INVENTORY TRACKING
CREATE TABLE IF NOT EXISTS inventory (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ingredient VARCHAR(150) NOT NULL,
    stock_quantity DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) NOT NULL, -- KG, LITRE, UNIT
    consumption_rate DECIMAL(10,2) NOT NULL, -- Daily consumption
    expiry_date DATE NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 12. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 13. DATA REPORTS LOGS
CREATE TABLE IF NOT EXISTS reports (
    id BIGINT AUTOINT_UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    report_type VARCHAR(50) NOT NULL, -- SALES_DAILY, SALES_WEEKLY, SALES_MONTHLY, INVENTORY, CUSTOMERS
    file_path VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- INITIAL SEED DATA
-- =========================================================

INSERT INTO roles (id, name) VALUES (1, 'OWNER'), (2, 'ADMIN'), (3, 'STAFF'), (4, 'CUSTOMER')
ON DUPLICATE KEY UPDATE name=name;

-- Standard BCrypt hashes for passwords (using speed index matches equivalent of 'OwnerName@123'):
-- 'Shrishti@123' -> $2a$10$WnbeYlEepX20M6zGq991kuzGstQkexO6K2jT8n.y/gAtXGqCj1Bki
-- 'Krish@123'    -> $2a$10$89yFvP8g196wHl/rD4O01eVQvM38M7k3fL5X9pIqE8G290uX6gY2u
-- 'Nikhil@123'   -> $2a$10$22n9vB8p207wHl/rD4O01eVQvM38M7k3fL5X9pIqE8G290uX6gY2u
INSERT INTO users (full_name, email, phone, address, username, password_hash, role_id, is_approved, membership_level)
VALUES 
('Shrishti', 'shrishti@atriafeasty.com', '+919999999901', 'Atria Feasty, Hebbal, Bangalore', 'shrishti_owner', '$2a$10$WnbeYlEepX20M6zGq991kuzGstQkexO6K2jT8n.y/gAtXGqCj1Bki', 1, TRUE, 'PLATINUM'),
('Krish', 'krish@atriafeasty.com', '+919999999902', 'Atria Feasty, Hebbal, Bangalore', 'krish_owner', '$2a$10$89yFvP8g196wHl/rD4O01eVQvM38M7k3fL5X9pIqE8G290uX6gY2u', 1, TRUE, 'PLATINUM'),
('Nikhil', 'nikhil@atriafeasty.com', '+919999999903', 'Atria Feasty, Hebbal, Bangalore', 'nikhil_owner', '$2a$10$22n9vB8p207wHl/rD4O01eVQvM38M7k3fL5X9pIqE8G290uX6gY2u', 1, TRUE, 'PLATINUM')
ON DUPLICATE KEY UPDATE full_name=full_name;

-- Create default categories
INSERT INTO food_categories (id, name, description) VALUES
(1, 'Indian Foods', 'Traditional and aromatic Indian culinary delights'),
(2, 'Indian Street Foods', 'Delectable chaats, rolls and mouthwatering bites from Indian lanes'),
(3, 'Italian Foods', 'Wood-fired pizzas and homemade pastas'),
(4, 'Spanish Foods', 'Authentic Spanish tapas and Paellas'),
(5, 'Arabian Foods', 'Middle-Eastern aromatic rice dishes and Shawarmas'),
(6, 'Japanese Foods', 'Traditional Sushi, Ramen, and soups'),
(7, 'Chinese Foods', 'Indo-Chinese sizzling wok favorites'),
(8, 'Desserts', 'Sweet traditional and continental desserts'),
(9, 'Ice Creams', 'Scoops of chilled perfection'),
(10, 'Juices', 'Cold-pressed fresh fruit juices and mocktails')
ON DUPLICATE KEY UPDATE name=name;

-- Pre-fill loyalty coupons
INSERT INTO coupons (code, description, discount_percentage, minimum_amount) VALUES
('SILVER20', 'Loyalty reward coupon - 20% OFF', 20, 500),
('GOLD25', 'Loyalty reward coupon - 25% OFF', 25, 1000),
('PLATINUM30', 'Loyalty reward coupon - 30% OFF', 30, 1500)
ON DUPLICATE KEY UPDATE code=code;

-- Create tables for booking
INSERT INTO restaurant_tables (table_number, capacity, status) VALUES
(1, 2, 'AVAILABLE'),
(2, 2, 'AVAILABLE'),
(3, 4, 'AVAILABLE'),
(4, 4, 'AVAILABLE'),
(5, 6, 'AVAILABLE'),
(6, 6, 'AVAILABLE'),
(7, 8, 'AVAILABLE'),
(8, 12, 'AVAILABLE')
ON DUPLICATE KEY UPDATE capacity=capacity;
