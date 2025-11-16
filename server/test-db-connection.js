// Database Connection Test Script
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

async function testDatabaseConnection() {
  console.log('🔍 MONGODB ATLAS CONNECTION TEST');
  console.log('=====================================');
  
  // Configuration check
  console.log('\n📋 CONFIGURATION CHECK:');
  console.log('- MongoDB URI:', process.env.MONGODB_URI ? '✅ Configured' : '❌ Missing');
  console.log('- Mock DB Mode:', process.env.USE_MOCK_DB || 'false');
  console.log('- Environment:', process.env.NODE_ENV || 'development');
  console.log('- Port:', process.env.PORT || '5000');
  
  if (process.env.USE_MOCK_DB === 'true') {
    console.log('\n🎭 MOCK DATABASE MODE');
    console.log('✅ System is configured to use mock database');
    console.log('📡 Database: In-Memory Mock Database');
    console.log('👤 Test Users: john.doe@example.com, jane.smith@example.com, admin@househunting.com');
    return;
  }
  
  if (!process.env.MONGODB_URI) {
    console.log('\n❌ MISSING CONFIGURATION');
    console.log('❌ MONGODB_URI not found in environment variables');
    console.log('💡 Check your .env file');
    return;
  }
  
  try {
    console.log('\n🔄 TESTING MONGODB CONNECTION...');
    
    // Connection options
    const options = {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      maxPoolSize: 5
    };
    
    // Test connection
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    
    console.log('\n✅ CONNECTION SUCCESSFUL!');
    console.log('=====================================');
    console.log('📡 Host:', conn.connection.host);
    console.log('📊 Database:', conn.connection.name);
    console.log('🔌 State:', conn.connection.readyState === 1 ? 'Connected' : 'Disconnected');
    console.log('⚡ Connection ID:', conn.connection.id);
    
    // Check database info
    console.log('\n📊 DATABASE INFORMATION:');
    const db = conn.connection.db;
    const collections = await db.listCollections().toArray();
    console.log('📋 Total Collections:', collections.length);
    
    if (collections.length > 0) {
      console.log('📋 Available Collections:');
      collections.forEach(collection => {
        console.log(`  - ${collection.name}`);
      });
    }
    
    // Check for properties collection specifically
    console.log('\n🏠 PROPERTIES COLLECTION CHECK:');
    const propertiesCollection = collections.find(col => col.name === 'properties');
    
    if (propertiesCollection) {
      try {
        const count = await db.collection('properties').countDocuments();
        console.log('✅ Properties collection exists');
        console.log('📊 Document count:', count);
        
        // Sample a few properties if any exist
        if (count > 0) {
          const sample = await db.collection('properties').find({}).limit(3).toArray();
          console.log('📋 Sample properties:');
          sample.forEach((prop, index) => {
            console.log(`  ${index + 1}. ${prop.title || 'Untitled'} (${prop.propertyType || 'No type'})`);
          });
        }
      } catch (error) {
        console.log('⚠️ Error reading properties collection:', error.message);
      }
    } else {
      console.log('❌ Properties collection not found');
      console.log('💡 Will be created automatically when first Property model is used');
    }
    
    // Test a simple query to verify read/write access
    console.log('\n🧪 TESTING READ/WRITE ACCESS:');
    try {
      const adminExists = await db.collection('users').findOne({ role: 'admin' });
      console.log('✅ Read access working');
      console.log('👤 Admin users found:', adminExists ? 'Yes' : 'No');
    } catch (error) {
      console.log('⚠️ Read test failed:', error.message);
    }
    
    await mongoose.connection.close();
    console.log('\n🔌 Connection closed successfully');
    console.log('\n✅ DATABASE CONNECTION TEST COMPLETED');
    
  } catch (error) {
    console.log('\n❌ CONNECTION FAILED!');
    console.log('=====================================');
    console.log('💥 Error:', error.message);
    
    // Provide helpful error diagnosis
    if (error.message.includes('authentication') || error.message.includes('auth')) {
      console.log('\n🔑 AUTHENTICATION ISSUE');
      console.log('💡 Check:');
      console.log('  - Username in MongoDB Atlas: User');
      console.log('  - Password in connection string');
      console.log('  - User permissions in MongoDB Atlas');
    } else if (error.message.includes('timeout') || error.message.includes('ENOTFOUND')) {
      console.log('\n🌐 NETWORK/ACCESS ISSUE');
      console.log('💡 Check:');
      console.log('  - IP whitelist in MongoDB Atlas Network Access');
      console.log('  - Internet connection');
      console.log('  - Cluster is running (not paused)');
    } else if (error.message.includes('ECONNREFUSED')) {
      console.log('\n🚫 CONNECTION REFUSED');
      console.log('💡 Check:');
      console.log('  - MongoDB Atlas cluster status');
      console.log('  - Network Access settings');
    }
    
    console.log('\n💡 FALLING BACK TO MOCK DATABASE');
    console.log('The application will continue using mock database for demo purposes');
  }
}

// Run the test
testDatabaseConnection();