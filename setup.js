#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🎓 School Management API Setup');
console.log('================================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
    console.log('❌ .env file not found. Creating default configuration...');
    const defaultEnv = `# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=school_management
DB_PORT=3306

# Server Configuration
PORT=3000

# Skip database connection test on startup (set to false when database is ready)
SKIP_DB_TEST=true
`;
    fs.writeFileSync(envPath, defaultEnv);
    console.log('✅ .env file created with default settings.\n');
} else {
    console.log('✅ .env file found.\n');
}

// Display setup instructions
console.log('📋 Setup Instructions:');
console.log('=====================\n');

console.log('1. 📁 Database Setup:');
console.log('   - Make sure MySQL is installed and running');
console.log('   - Create a database named "school_management"');
console.log('   - Run the SQL script: mysql -u root -p < database/schema.sql');
console.log('   - Update DB_PASSWORD in .env file with your MySQL password');
console.log('   - Set SKIP_DB_TEST=false in .env file\n');

console.log('2. 🚀 Start the Server:');
console.log('   npm start\n');

console.log('3. 🧪 Test the API:');
console.log('   - Health Check: GET http://localhost:3000/health');
console.log('   - Add School: POST http://localhost:3000/api/addSchool');
console.log('   - List Schools: GET http://localhost:3000/api/listSchools?lat=28.6139&lng=77.2090\n');

console.log('4. 📮 Postman Collection:');
console.log('   - Import postman-collection.json into Postman');
console.log('   - Update the base_url variable if needed\n');

console.log('5. 📚 API Documentation:');
console.log('   - Check README.md for detailed documentation');
console.log('   - Visit http://localhost:3000 for API overview\n');

console.log('🎉 Setup complete! Follow the instructions above to get started.');
