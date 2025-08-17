#!/usr/bin/env node

/**
 * Database Connection Test Script
 * Run with: node test-db-connection.js
 */

const { Pool } = require('pg');
require('dotenv').config();

async function testDatabaseConnection() {
  console.log('🔍 Testing PostgreSQL Database Connection...\n');
  
  // Display connection info (without password)
  const dbUrl = process.env.DATABASE_URL || 'postgresql://localhost:5432/todo_app';
  const urlParts = dbUrl.match(/postgresql:\/\/([^:]+):([^@]+)@([^:]+):(\d+)\/(.+)/);
  
  if (urlParts) {
    const [, username, , host, port, database] = urlParts;
    console.log('📋 Connection Details:');
    console.log(`   Host: ${host}`);
    console.log(`   Port: ${port}`);
    console.log(`   Database: ${database}`);
    console.log(`   Username: ${username}`);
    console.log(`   Password: [HIDDEN]`);
    console.log(`   SSL: ${process.env.NODE_ENV === 'production' ? 'enabled' : 'disabled'}\n`);
  } else {
    console.log('📋 Connection Details:');
    console.log(`   URL: ${dbUrl}\n`);
  }

  // Create connection pool
  const pool = new Pool({
    connectionString: dbUrl,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000
  });

  try {
    console.log('🔄 Attempting to connect...');
    
    // Test connection
    const client = await pool.connect();
    console.log('✅ Connection successful!');
    
    // Test basic query
    console.log('🔄 Testing basic query...');
    const result = await client.query('SELECT version()');
    console.log('✅ Query successful!');
    console.log(`   PostgreSQL version: ${result.rows[0].version.split(' ')[1]}`);
    
    // Test database info
    console.log('🔄 Getting database information...');
    const dbInfo = await client.query(`
      SELECT 
        current_database() as database,
        current_user as user,
        inet_server_addr() as server_ip,
        inet_server_port() as server_port
    `);
    
    console.log('✅ Database info retrieved:');
    console.log(`   Current database: ${dbInfo.rows[0].database}`);
    console.log(`   Current user: ${dbInfo.rows[0].user}`);
    console.log(`   Server IP: ${dbInfo.rows[0].server_ip}`);
    console.log(`   Server port: ${dbInfo.rows[0].server_port}`);
    
    // Test if tables exist
    console.log('🔄 Checking existing tables...');
    const tables = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    if (tables.rows.length > 0) {
      console.log('✅ Existing tables found:');
      tables.rows.forEach(row => console.log(`   - ${row.table_name}`));
    } else {
      console.log('ℹ️  No tables found in public schema');
    }
    
    client.release();
    console.log('\n🎉 All tests passed! Database connection is working properly.');
    
  } catch (error) {
    console.error('\n❌ Connection failed:');
    console.error(`   Error: ${error.message}`);
    console.error(`   Code: ${error.code}`);
    
    // Provide specific troubleshooting advice
    console.error('\n🔧 Troubleshooting Guide:');
    
    if (error.code === 'ECONNREFUSED') {
      console.error('   • Connection refused - PostgreSQL server is not running or not accessible');
      console.error('   • Check if PostgreSQL service is started');
      console.error('   • Verify the host and port are correct');
    } else if (error.code === 'ENOTFOUND') {
      console.error('   • Host not found - DNS resolution failed');
      console.error('   • Check if the hostname is correct');
      console.error('   • Verify network connectivity');
    } else if (error.code === 'ETIMEDOUT') {
      console.error('   • Connection timeout - server took too long to respond');
      console.error('   • Check network latency and firewall settings');
    } else if (error.message.includes('authentication failed')) {
      console.error('   • Authentication failed - wrong username or password');
      console.error('   • Verify credentials in your DATABASE_URL');
    } else if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.error('   • Database does not exist');
      console.error('   • Create the database first: CREATE DATABASE todo_app;');
    } else if (error.message.includes('no pg_hba.conf entry')) {
      console.error('   • Access denied by PostgreSQL server');
      console.error('   • Your IP address is not whitelisted in pg_hba.conf');
      console.error('   • Contact database administrator to whitelist your IP');
      console.error('   • Or use a VPN/SSH tunnel to connect');
    }
    
    console.error('\n💡 Common Solutions:');
    console.error('   1. Check your .env file has correct DATABASE_URL');
    console.error('   2. Ensure PostgreSQL server is running and accessible');
    console.error('   3. Verify your IP is whitelisted in pg_hba.conf');
    console.error('   4. Check firewall and security group settings');
    console.error('   5. Try connecting with psql command line tool first');
    
  } finally {
    await pool.end();
  }
}

// Check if pg module is available
try {
  require('pg');
} catch (error) {
  console.error('❌ PostgreSQL client not found. Install it first:');
  console.error('   npm install pg');
  process.exit(1);
}

testDatabaseConnection();
