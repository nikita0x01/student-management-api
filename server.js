const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');
const schoolRoutes = require('./routes/schoolRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', schoolRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'School Management API',
        endpoints: {
            'POST /api/addSchool': 'Add a new school',
            'GET /api/listSchools': 'List schools sorted by distance from user location',
            'GET /health': 'Health check endpoint'
        },
        examples: {
            addSchool: {
                method: 'POST',
                url: '/api/addSchool',
                body: {
                    name: 'Example School',
                    address: '123 Main St, City',
                    latitude: 28.6139,
                    longitude: 77.2090
                }
            },
            listSchools: {
                method: 'GET',
                url: '/api/listSchools?latitude=28.6139&longitude=77.2090'
            }
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// Start server
const startServer = async () => {
    try {
        // Test database connection only if SKIP_DB_TEST is not true
        if (process.env.SKIP_DB_TEST !== 'true') {
            await testConnection();
        } else {
            console.log('Skipping database connection test (SKIP_DB_TEST=true)');
        }
        
        // Start server
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(`API endpoints available at:`);
            console.log(`  POST http://localhost:${PORT}/api/addSchool`);
            console.log(`  GET  http://localhost:${PORT}/api/listSchools`);
            console.log(`  GET  http://localhost:${PORT}/health`);
            if (process.env.SKIP_DB_TEST === 'true') {
                console.log('\nNOTE: Database connection is skipped. Please set up MySQL database and set SKIP_DB_TEST=false');
            }
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
