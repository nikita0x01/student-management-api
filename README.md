# School Management API

A Node.js REST API for managing school data with MySQL database. This API allows users to add new schools and retrieve schools sorted by proximity to a user-specified location.

## Features

- **Add School API**: Add new schools with name, address, and coordinates
- **List Schools API**: Retrieve all schools sorted by distance from user's location
- **Distance Calculation**: Uses Haversine formula for accurate geographical distance calculation
- **Input Validation**: Comprehensive validation for all input data
- **Error Handling**: Proper error handling and response formatting

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **mysql2** - MySQL driver for Node.js
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- MySQL client (for database setup)

## Installation

1. **Clone or download the project**
   ```bash
   cd school-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MySQL database**
   - Create a database named `school_management`
   - Execute the SQL script from `database/schema.sql`
   ```sql
   -- You can run this directly in MySQL client
   mysql -u root -p < database/schema.sql
   ```

4. **Configure environment variables**
   - Copy `.env` file and update database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=school_management
   DB_PORT=3306
   PORT=3000
   ```

## Running the Application

1. **Start the server**
   ```bash
   npm start
   ```

2. **Server will start on port 3000**
   - API Base URL: `http://localhost:3000/api`
   - Health Check: `http://localhost:3000/health`

## API Endpoints

### 1. Add School

**Endpoint**: `POST /api/addSchool`

**Description**: Add a new school to the database

**Request Body**:
```json
{
  "name": "Delhi Public School",
  "address": "Sector 45, Gurgaon, Haryana",
  "latitude": 28.4471,
  "longitude": 77.0465
}
```

**Response**:
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Sector 45, Gurgaon, Haryana",
    "latitude": 28.4471,
    "longitude": 77.0465
  }
}
```

**Validation Rules**:
- All fields are required
- Name and address must be non-empty strings
- Latitude must be between -90 and 90
- Longitude must be between -180 and 180

### 2. List Schools

**Endpoint**: `GET /api/listSchools`

**Description**: Get all schools sorted by distance from user's location

**Query Parameters**:
- `latitude` (required): User's latitude
- `longitude` (required): User's longitude

**Example Request**:
```
GET /api/listSchools?latitude=28.6139&longitude=77.2090
```

**Response**:
```json
{
  "success": true,
  "message": "Schools retrieved successfully",
  "count": 5,
  "data": [
    {
      "id": 1,
      "name": "Delhi Public School",
      "address": "Sector 45, Gurgaon, Haryana",
      "latitude": 28.4471,
      "longitude": 77.0465,
      "created_at": "2024-01-01T10:00:00.000Z",
      "distance": 15.23
    }
  ]
}
```

### 3. Health Check

**Endpoint**: `GET /health`

**Description**: Check if the server is running

**Response**:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T10:00:00.000Z"
}
```

## Postman Collection

### Import the following requests into Postman:

#### 1. Add School
- **Method**: POST
- **URL**: `{{base_url}}/api/addSchool`
- **Headers**: `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "name": "Example School",
  "address": "123 Main St, City",
  "latitude": 28.6139,
  "longitude": 77.2090
}
```

#### 2. List Schools
- **Method**: GET
- **URL**: `{{base_url}}/api/listSchools?latitude=28.6139&longitude=77.2090`
- **Headers**: None required

#### 3. Health Check
- **Method**: GET
- **URL**: `{{base_url}}/health`
- **Headers**: None required

**Variables**:
- `base_url`: `http://localhost:3000`

## Database Schema

### Schools Table

```sql
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Distance Calculation

The API uses the **Haversine formula** to calculate the great-circle distance between two points on Earth's surface:

- Formula calculates distance in kilometers
- Results are rounded to 2 decimal places
- Earth's radius used: 6,371 km

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Common HTTP Status Codes**:
- `200`: Success
- `201`: Created (for successful POST requests)
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

## Project Structure

```
school-management/
|-- config/
|   |-- database.js          # Database configuration
|-- controllers/
|   |-- schoolController.js  # Business logic
|-- database/
|   |-- schema.sql          # Database schema
|-- routes/
|   |-- schoolRoutes.js     # API routes
|-- .env                    # Environment variables
|-- package.json           # Dependencies
|-- server.js              # Main server file
|-- README.md              # Documentation
```

## Deployment

### For Local Development:
1. Ensure MySQL is running
2. Configure `.env` file
3. Run `npm start`

### For Production:
1. Set up production database
2. Configure environment variables
3. Use process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "school-api"
   ```

## Sample Data

The database schema includes sample school data for testing:
- Delhi Public School (Gurgaon)
- Springdale School (Bangalore)
- St. Mary's School (Mumbai)
- Kendriya Vidyalaya (Chandigarh)
- International School (Kolkata)

## Troubleshooting

### Common Issues:

1. **Database Connection Error**
   - Check MySQL service is running
   - Verify database credentials in `.env`
   - Ensure database `school_management` exists

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill process using the port

3. **Validation Errors**
   - Check all required fields are present
   - Verify latitude/longitude ranges
   - Ensure data types are correct

## License

ISC License
