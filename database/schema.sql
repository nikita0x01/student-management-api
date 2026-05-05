-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS school_management;

-- Use the database
USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes for better performance
CREATE INDEX idx_location ON schools(latitude, longitude);
CREATE INDEX idx_name ON schools(name);

-- Insert sample data for testing
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Delhi Public School', 'Sector 45, Gurgaon, Haryana', 28.4471, 77.0465),
('Springdale School', 'MG Road, Bangalore, Karnataka', 12.9716, 77.5946),
('St. Marys School', 'Bandra West, Mumbai, Maharashtra', 19.0596, 72.8295),
('Kendriya Vidyalaya', 'Sector 17, Chandigarh', 30.7333, 76.7794),
('International School', 'Salt Lake, Kolkata, West Bengal', 22.5758, 88.4378);
