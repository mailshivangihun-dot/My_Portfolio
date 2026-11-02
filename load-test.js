import http from 'k6/http';
import { check, sleep } from 'k6';

// Define the load testing stages and performance goals
export const options = {
    stages: [
        { duration: '15s', target: 5 },   // Ramp up to 5 virtual users over 15 seconds
        { duration: '30s', target: 10 },  // Ramp up to 10 virtual users for 30 seconds
        { duration: '15s', target: 0 },   // Ramp down to 0 users
    ],
    thresholds: {
        http_req_duration: ['p(95)<600'], // 95% of requests must complete under 600ms
        http_req_failed: ['rate<0.01'],   // Error rate must be less than 1%
    },
};

export default function () {
    const url = 'https://pkcpxnlttlckqxecknqn.supabase.co/rest/v1/appointments';

    // Replace 'YOUR_SUPABASE_ANON_KEY' with your actual VITE_SUPABASE_ANON_KEY from .env
    const anonKey = 'YOUR_SUPABASE_ANON_KEY';

    // Generate unique test data per iteration to avoid collisionss
    const uniqueId = `${__VU}-${__ITER}-${Date.now()}`;

    const payload = JSON.stringify({
        full_name: `Load Test Runner ${uniqueId}`,
        email: `runner_${uniqueId}@loadtest.local`,
        phone: '+919999999999',
        program: 'Elite Athlete High-Performance Fueling',
        diet_preference: 'Vegetarian / Eggetarian',
        preferred_date: '2026-11-15',
        time_slot: 'Morning (09:00 AM - 12:00 PM)',
        notes: '[LOAD_TEST] Automated benchmark entry',
        status: 'pending',
    });

    const params = {
        headers: {
            'apikey': anonKey,
            'Authorization': `Bearer ${anonKey}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation',
        },
    };

    let res = http.post(url, payload, params);

    // Validate that Supabase successfully created the record (HTTP 201 Created)
    check(res, {
        'is status 201': (r) => r.status === 201,
    });

    sleep(1); // Brief pause between requests per virtual user
}