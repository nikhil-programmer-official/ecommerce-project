const fetch = require('node-fetch');

async function testAPI() {
    console.log('Testing E-commerce API...\n');
    
    // Test 1: Server health
    console.log('1. Testing server health...');
    try {
        const health = await fetch('http://localhost:5000/');
        console.log(`✓ Server running: ${health.status}`);
    } catch (error) {
        console.log('✗ Server not running');
        return;
    }
    
    // Test 2: Get products
    console.log('\n2. Testing products endpoint...');
    try {
        const products = await fetch('http://localhost:5000/api/products');
        const data = await products.json();
        console.log(`✓ Found ${data.length} products`);
    } catch (error) {
        console.log('✗ Products endpoint failed');
    }
    
    // Test 3: Register user
    console.log('\n3. Testing user registration...');
    try {
        const register = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test User',
                email: `test${Date.now()}@example.com`,
                password: 'password123'
            })
        });
        const userData = await register.json();
        if (register.ok) {
            console.log('✓ User registered:', userData.email);
        } else {
            console.log('✗ Registration failed:', userData.message);
        }
    } catch (error) {
        console.log('✗ Registration error:', error.message);
    }
    
    console.log('\n✅ All tests completed!');
}

testAPI();