-- Expense Management Database Schema
-- Create the database
CREATE DATABASE IF NOT EXISTS expensedb;
USE expensedb;

-- Create the expense table
CREATE TABLE IF NOT EXISTS expense (
    id INT PRIMARY KEY AUTO_INCREMENT,
    amount DOUBLE NOT NULL CHECK (amount > 0),
    category VARCHAR(20) NOT NULL,
    date DATE NOT NULL,
    description VARCHAR(200),
    payment_method VARCHAR(20) NOT NULL,
    CONSTRAINT chk_category CHECK (category IN ('FOOD', 'TRANSPORT', 'ENTERTAINMENT', 'BILLS', 'HEALTHCARE', 'SHOPPING', 'TRAVEL', 'OTHER')),
    CONSTRAINT chk_payment CHECK (payment_method IN ('CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'UPI', 'NET_BANKING'))
);

-- Sample data for testing
INSERT INTO expense (amount, category, date, description, payment_method) 
VALUES 
    (1500.00, 'FOOD', '2025-11-15', 'Dinner at Italian restaurant', 'CREDIT_CARD'),
    (500.00, 'TRANSPORT', '2025-11-14', 'Uber ride to office', 'UPI'),
    (2500.00, 'ENTERTAINMENT', '2025-11-10', 'Movie tickets and popcorn', 'DEBIT_CARD'),
    (3500.00, 'BILLS', '2025-11-01', 'Electricity bill payment', 'NET_BANKING'),
    (800.00, 'HEALTHCARE', '2025-11-08', 'Medicine from pharmacy', 'CASH'),
    (4500.00, 'SHOPPING', '2025-11-12', 'New shoes and clothes', 'CREDIT_CARD'),
    (15000.00, 'TRAVEL', '2025-10-25', 'Flight tickets to Goa', 'CREDIT_CARD'),
    (250.00, 'OTHER', '2025-11-16', 'Donation to charity', 'UPI'),
    (1200.00, 'FOOD', '2025-11-13', 'Grocery shopping', 'DEBIT_CARD'),
    (600.00, 'TRANSPORT', '2025-11-11', 'Petrol for car', 'CASH');
