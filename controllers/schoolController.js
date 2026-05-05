const { pool } = require('../config/database');

// Validation helper functions
const validateSchoolInput = (req, res, next) => {
    const { name, address, latitude, longitude } = req.body;

    // Check if all required fields are present
    if (!name || !address || latitude === undefined || longitude === undefined) {
        return res.status(400).json({
            success: false,
            message: 'All fields (name, address, latitude, longitude) are required'
        });
    }

    // Validate name
    if (typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Name must be a non-empty string'
        });
    }

    // Validate address
    if (typeof address !== 'string' || address.trim().length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Address must be a non-empty string'
        });
    }

    // Validate latitude
    const lat = parseFloat(latitude);
    if (isNaN(lat) || lat < -90 || lat > 90) {
        return res.status(400).json({
            success: false,
            message: 'Latitude must be a number between -90 and 90'
        });
    }

    // Validate longitude
    const lng = parseFloat(longitude);
    if (isNaN(lng) || lng < -180 || lng > 180) {
        return res.status(400).json({
            success: false,
            message: 'Longitude must be a number between -180 and 180'
        });
    }

    // Attach validated data to request object
    req.validatedData = {
        name: name.trim(),
        address: address.trim(),
        latitude: lat,
        longitude: lng
    };

    next();
};

// Add a new school
const addSchool = async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.validatedData;

        const query = `
            INSERT INTO schools (name, address, latitude, longitude)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await pool.execute(query, [name, address, latitude, longitude]);

        res.status(201).json({
            success: true,
            message: 'School added successfully',
            data: {
                id: result.insertId,
                name,
                address,
                latitude,
                longitude
            }
        });
    } catch (error) {
        console.error('Error adding school:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Calculate distance between two points using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return distance;
};

// List schools sorted by distance from user's location
const listSchools = async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        // Validate query parameters
        const userLat = parseFloat(latitude);
        const userLng = parseFloat(longitude);

        if (isNaN(userLat) || isNaN(userLng)) {
            return res.status(400).json({
                success: false,
                message: 'Valid latitude and longitude are required as query parameters'
            });
        }

        if (userLat < -90 || userLat > 90 || userLng < -180 || userLng > 180) {
            return res.status(400).json({
                success: false,
                message: 'Latitude must be between -90 and 90, longitude must be between -180 and 180'
            });
        }

        // Fetch all schools from database
        const query = 'SELECT * FROM schools';
        const [schools] = await pool.execute(query);

        // Calculate distance for each school and sort
        const schoolsWithDistance = schools.map(school => {
            const distance = calculateDistance(userLat, userLng, school.latitude, school.longitude);
            return {
                ...school,
                distance: Math.round(distance * 100) / 100 // Round to 2 decimal places
            };
        });

        // Sort by distance
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);

        res.status(200).json({
            success: true,
            message: 'Schools retrieved successfully',
            count: schoolsWithDistance.length,
            data: schoolsWithDistance
        });
    } catch (error) {
        console.error('Error listing schools:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = {
    validateSchoolInput,
    addSchool,
    listSchools
};
