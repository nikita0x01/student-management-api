const http = require('http');

// Helper function to make HTTP requests
function makeRequest(options, data = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => {
                body += chunk;
            });
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: body
                });
            });
        });

        req.on('error', (err) => {
            reject(err);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

// Test the API endpoints
async function testAPI() {
    console.log('Testing School Management API...\n');

    try {
        // Test 1: Health check endpoint
        console.log('1. Testing GET /health');
        const healthResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/health',
            method: 'GET'
        });
        console.log(`Status: ${healthResponse.statusCode}`);
        console.log(`Response: ${healthResponse.body}\n`);

        // Test 2: Root endpoint
        console.log('2. Testing GET /');
        const rootResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/',
            method: 'GET'
        });
        console.log(`Status: ${rootResponse.statusCode}`);
        console.log(`Response: ${rootResponse.body}\n`);

        // Test 3: Add School endpoint (without database)
        console.log('3. Testing POST /api/addSchool');
        const addSchoolData = {
            name: 'Test School',
            address: '123 Test Street',
            latitude: 28.6139,
            longitude: 77.2090
        };
        
        const addSchoolResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/api/addSchool',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(JSON.stringify(addSchoolData))
            }
        }, addSchoolData);
        
        console.log(`Status: ${addSchoolResponse.statusCode}`);
        console.log(`Response: ${addSchoolResponse.body}\n`);

        // Test 4: List Schools endpoint (without database)
        console.log('4. Testing GET /api/listSchools');
        const listSchoolsResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/api/listSchools?latitude=28.6139&longitude=77.2090',
            method: 'GET'
        });
        console.log(`Status: ${listSchoolsResponse.statusCode}`);
        console.log(`Response: ${listSchoolsResponse.body}\n`);

        // Test 5: Invalid endpoint
        console.log('5. Testing GET /invalid');
        const invalidResponse = await makeRequest({
            hostname: 'localhost',
            port: 3000,
            path: '/invalid',
            method: 'GET'
        });
        console.log(`Status: ${invalidResponse.statusCode}`);
        console.log(`Response: ${invalidResponse.body}\n`);

        console.log('API testing completed!');

    } catch (error) {
        console.error('Error during testing:', error.message);
    }
}

// Run the tests
testAPI();
