// src/config/database.js
const mongoose = require('mongoose');
const mockDatabase = require('./mockDatabase');

const connectDB = async () => {
  try {
    // Check if we should use mock database (for demo without MongoDB)
    if (process.env.USE_MOCK_DB === 'true') {
      console.log('\n✅ Using Mock Database (Demo Mode)');
      console.log('📡 Database: In-Memory Mock Database');
      console.log('👤 Test Users: john.doe@example.com, jane.smith@example.com, admin@househunting.com\n');
      
      return { 
        connection: { 
          name: 'mock-database',
          host: 'local-memory'
        }
      };
    }

    // MongoDB Connection Options for Atlas
    const options = {
      serverSelectionTimeoutMS: 30000, // Timeout after 30s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
      maxPoolSize: 10, // Maintain up to 10 socket connections
      minPoolSize: 2, // Maintain at least 2 socket connections
    };

    console.log('\n🔄 Connecting to MongoDB Atlas...');
    console.log('📡 Cluster: cluster0.m1pa3jf.mongodb.net');
    console.log('📊 Database: sample_mflix');
    
    // Connect to MongoDB Atlas
    const conn = await mongoose.connect(process.env.MONGODB_URI, options);

    console.log('\n✅ MongoDB Atlas Connected Successfully!');
    console.log(`📡 Host: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🔌 Connection State: ${conn.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
    console.log(`⚡ Collections Available: ${Object.keys(conn.connection.collections).length}\n`);

    // Handle connection events
    mongoose.connection.on('connected', () => {
      console.log('✅ Mongoose connected to MongoDB Atlas');
    });

    mongoose.connection.on('error', (err) => {
      console.error('❌ Mongoose connection error:', err.message);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ Mongoose disconnected from MongoDB Atlas');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('🔌 MongoDB connection closed through app termination');
      process.exit(0);
    });

    return conn;
  } catch (error) {
    console.error('\n❌ MongoDB Connection Error:');
    console.error(`   Message: ${error.message}`);
    
    // Provide helpful error messages
    if (error.message.includes('authentication failed')) {
      console.error('   ⚠️ Authentication failed - Check username and password in .env');
    } else if (error.message.includes('ENOTFOUND')) {
      console.error('   ⚠️ Cannot find MongoDB cluster - Check cluster address in .env');
    } else if (error.message.includes('network')) {
      console.error('   ⚠️ Network error - Check your internet connection');
    } else if (error.message.includes('timeout')) {
      console.error('   ⚠️ Connection timeout - MongoDB Atlas may be unreachable');
    }
    
    console.log('\n🔄 Falling back to mock database for demo...');
    
    console.log('\n✅ Using Mock Database (Fallback Mode)');
    console.log('📡 Database: In-Memory Mock Database');
    console.log('👤 Test Users: john.doe@example.com, jane.smith@example.com, admin@househunting.com\n');
    
    return { 
      connection: { 
        name: 'mock-database-fallback',
        host: 'local-memory'
      }
    };
  }
};

module.exports = connectDB;
