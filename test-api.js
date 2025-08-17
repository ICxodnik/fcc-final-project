#!/usr/bin/env node

/**
 * Simple API Test Script for TODO App
 * Run with: node test-api.js
 */

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
    console.log('🧪 Testing TODO App API endpoints...\n');

    try {
        // Test 1: User identification
        console.log('1. Testing user identification...');
        const userResponse = await fetch(`${BASE_URL}/api/user`);
        const userData = await userResponse.json();
        console.log('✅ User identified:', userData.userId ? 'SUCCESS' : 'FAILED');
        
        // Test 2: Health check
        console.log('\n2. Testing health check...');
        const healthResponse = await fetch(`${BASE_URL}/health`);
        const healthData = await healthResponse.json();
        console.log('✅ Health check:', healthData.status === 'OK' ? 'SUCCESS' : 'FAILED');
        
        // Test 3: Create task
        console.log('\n3. Testing task creation...');
        const taskData = {
            title: 'Test Task',
            description: 'This is a test task for API testing'
        };
        
        const createResponse = await fetch(`${BASE_URL}/api/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(taskData)
        });
        
        if (createResponse.ok) {
            const newTask = await createResponse.json();
            console.log('✅ Task created:', newTask.id ? 'SUCCESS' : 'FAILED');
            
            // Test 4: Get tasks
            console.log('\n4. Testing task retrieval...');
            const tasksResponse = await fetch(`${BASE_URL}/api/tasks`);
            const tasks = await tasksResponse.json();
            console.log('✅ Tasks retrieved:', tasks.length > 0 ? 'SUCCESS' : 'FAILED');
            
            // Test 5: Update task
            console.log('\n5. Testing task update...');
            const updateData = {
                title: 'Updated Test Task',
                description: 'This task has been updated',
                completed: true
            };
            
            const updateResponse = await fetch(`${BASE_URL}/api/tasks/${newTask.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updateData)
            });
            
            if (updateResponse.ok) {
                const updatedTask = await updateResponse.json();
                console.log('✅ Task updated:', updatedTask.title === updateData.title ? 'SUCCESS' : 'FAILED');
            } else {
                console.log('❌ Task update failed');
            }
            
            // Test 6: Toggle task
            console.log('\n6. Testing task toggle...');
            const toggleResponse = await fetch(`${BASE_URL}/api/tasks/${newTask.id}/toggle`);
            if (toggleResponse.ok) {
                const toggledTask = await toggleResponse.json();
                console.log('✅ Task toggled:', toggledTask.completed !== updateData.completed ? 'SUCCESS' : 'FAILED');
            } else {
                console.log('❌ Task toggle failed');
            }
            
            // Test 7: Delete task
            console.log('\n7. Testing task deletion...');
            const deleteResponse = await fetch(`${BASE_URL}/api/tasks/${newTask.id}`, {
                method: 'DELETE'
            });
            
            if (deleteResponse.ok) {
                console.log('✅ Task deleted: SUCCESS');
            } else {
                console.log('❌ Task deletion failed');
            }
            
        } else {
            console.log('❌ Task creation failed');
        }
        
        console.log('\n🎉 API testing completed!');
        
    } catch (error) {
        console.error('\n❌ Error during testing:', error.message);
        console.log('\n💡 Make sure the server is running on http://localhost:3000');
    }
}

// Check if fetch is available (Node.js 18+)
if (typeof fetch === 'undefined') {
    console.log('❌ This script requires Node.js 18+ or you need to install node-fetch');
    console.log('💡 Install with: npm install node-fetch');
    process.exit(1);
}

testAPI();
