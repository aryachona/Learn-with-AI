const fetch = require('node-fetch');

async function testHealth() {
    try {
        const res = await fetch('http://localhost:5000/api/health');
        const data = await res.json();
        console.log('Health check response:', data);
    } catch (err) {
        console.error('Health check failed:', err.message);
    }
}

testHealth();
