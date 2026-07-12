import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000/api';

const runTests = async () => {
    console.log('--- Starting API Tests ---');

    let token = '';
    const testUser = {
        name: 'Test Setup User',
        email: `test${Date.now()}@example.com`,
        password: 'password123'
    };

    // 1. Register
    try {
        console.log('\nTesting /auth/register...');
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testUser)
        });
        const data = await res.json();
        if (res.ok) {
            console.log('✅ Register Success:', data.email);
            token = data.token;
        } else {
            console.error('❌ Register Failed:', data);
        }
    } catch (err) {
        console.error('❌ Register Error:', err.message);
    }

    // 2. Login
    try {
        console.log('\nTesting /auth/login...');
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: testUser.email, password: testUser.password })
        });
        const data = await res.json();
        if (res.ok) {
            console.log('✅ Login Success:', data.email);
            token = data.token; // Update token just in case
        } else {
            console.error('❌ Login Failed:', data);
        }
    } catch (err) {
        console.error('❌ Login Error:', err.message);
    }

    // 3. Get Me
    try {
        console.log('\nTesting /auth/me...');
        const res = await fetch(`${BASE_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) {
            console.log('✅ Get Me Success:', data.name);
        } else {
            console.error('❌ Get Me Failed:', data);
        }
    } catch (err) {
        console.error('❌ Get Me Error:', err.message);
    }


    // 6. Test Admin Login (Pre-seeded admin)
    let adminToken = '';
    try {
        console.log('\nTesting Admin Login...');
        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'admin@example.com', password: 'admin123' })
        });
        const data = await res.json();
        if (res.ok) {
            console.log('✅ Admin Login Success:', data.email);
            console.log('✅ Admin Role Verified:', data.role === 'admin' ? 'Yes' : 'No');
            adminToken = data.token;
        } else {
            console.error('❌ Admin Login Failed:', data);
        }
    } catch (err) {
        console.error('❌ Admin Login Error:', err.message);
    }

    // 7. Test Admin Create Tutorial
    let newTutorialId = '';
    try {
        console.log('\nTesting Admin Create Tutorial...');
        const newTut = {
            id: `test-tut-${Date.now()}`,
            title: 'Test Tutorial',
            playlist: 'http://youtube.com',
            questionsPath: '/test'
        };
        const res = await fetch(`${BASE_URL}/tutorials`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify(newTut)
        });
        const data = await res.json();
        if (res.ok) {
            console.log('✅ Create Tutorial Success:', data.title);
            newTutorialId = data._id;
        } else {
            console.error('❌ Create Tutorial Failed:', data);
        }
    } catch (err) {
        console.error('❌ Create Tutorial Error:', err.message);
    }

    // 8. Test Admin Delete Tutorial
    if (newTutorialId) {
        try {
            console.log('\nTesting Admin Delete Tutorial...');
            const res = await fetch(`${BASE_URL}/tutorials/${newTutorialId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${adminToken}`
                }
            });
            if (res.ok) {
                console.log('✅ Delete Tutorial Success');
            } else {
                const data = await res.json();
                console.error('❌ Delete Tutorial Failed:', data);
            }
        } catch (err) {
            console.error('❌ Delete Tutorial Error:', err.message);
        }
    }

    // 9. Test Admin Create Review
    let newReviewId = '';
    try {
        console.log('\nTesting Admin Create Review...');
        const newRev = {
            name: 'Test Reviewer',
            profession: 'Tester',
            review: 'This is a test review'
        };
        const res = await fetch(`${BASE_URL}/reviews`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminToken}`
            },
            body: JSON.stringify(newRev)
        });
        const data = await res.json();
        if (res.ok) {
            console.log('✅ Create Review Success:', data.name);
            newReviewId = data._id;
        } else {
            console.error('❌ Create Review Failed:', data);
        }
    } catch (err) {
        console.error('❌ Create Review Error:', err.message);
    }

    // 10. Test Admin Delete Review
    if (newReviewId) {
        try {
            console.log('\nTesting Admin Delete Review...');
            const res = await fetch(`${BASE_URL}/reviews/${newReviewId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${adminToken}`
                }
            });
            if (res.ok) {
                console.log('✅ Delete Review Success');
            } else {
                const data = await res.json();
                console.error('❌ Delete Review Failed:', data);
            }
        } catch (err) {
            console.error('❌ Delete Review Error:', err.message);
        }
    }

    // 4. Get Tutorials
    try {
        console.log('\nTesting /tutorials...');
        const res = await fetch(`${BASE_URL}/tutorials`);
        const data = await res.json();
        if (res.ok) {
            console.log(`✅ Get Tutorials Success: Retrieved ${data.length} tutorials`);
        } else {
            console.error('❌ Get Tutorials Failed:', data);
        }
    } catch (err) {
        console.error('❌ Get Tutorials Error:', err.message);
    }

    // 5. Get Reviews
    try {
        console.log('\nTesting /reviews...');
        const res = await fetch(`${BASE_URL}/reviews`);
        const data = await res.json();
        if (res.ok) {
            console.log(`✅ Get Reviews Success: Retrieved ${data.length} reviews`);
        } else {
            console.error('❌ Get Reviews Failed:', data);
        }
    } catch (err) {
        console.error('❌ Get Reviews Error:', err.message);
    }

    console.log('\n--- API Tests Finished ---');
};

runTests();
