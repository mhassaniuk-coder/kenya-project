# MongoDB Atlas Configuration Guide

## Current Configuration

The house hunting system backend has been configured to connect to MongoDB Atlas with the following settings:

### Connection Details
- **Cluster**: cluster0.m1pa3jf.mongodb.net
- **Database**: sample_mflix
- **Username**: User
- **Connection String**: `mongodb+srv://User:oyaya@cluster0.m1pa3jf.mongodb.net/sample_mflix?retryWrites=true&w=majority&appName=Cluster0`

### Configuration Files Updated

1. **`server/.env`** - Updated with MongoDB Atlas connection string
2. **`server/src/config/database.js`** - Enhanced with:
   - Robust error handling
   - Connection event listeners
   - Graceful shutdown handling
   - Helpful error messages for common issues
   - Automatic fallback to mock database if connection fails

## Connection Features

### Error Handling
The database configuration includes comprehensive error handling for:
- Authentication failures
- Network errors
- Connection timeouts
- DNS resolution issues

### Connection Options
```javascript
{
  serverSelectionTimeoutMS: 30000,  // 30 second timeout
  socketTimeoutMS: 45000,           // 45 second socket timeout
  maxPoolSize: 10,                  // Max 10 connections
  minPoolSize: 2                    // Min 2 connections
}
```

### Fallback Mode
If MongoDB Atlas connection fails, the system automatically falls back to an in-memory mock database for development/demo purposes.

## Troubleshooting

### Connection Timeout Issues

If you're experiencing connection timeouts, verify:

1. **Network Access in MongoDB Atlas**
   - Go to MongoDB Atlas Dashboard
   - Navigate to Network Access
   - Add your IP address or use `0.0.0.0/0` for testing (allow all IPs)

2. **Database User Credentials**
   - Verify username: `User`
   - Verify password: `oyaya`
   - Check that the user has read/write permissions

3. **Firewall/VPN**
   - Ensure your firewall allows outbound connections to MongoDB Atlas
   - Try disabling VPN if active

4. **Internet Connection**
   - Verify stable internet connection
   - Test connectivity to `cluster0.m1pa3jf.mongodb.net`

### Common Error Messages

**"Server selection timed out"**
- Check MongoDB Atlas Network Access settings
- Verify your IP is whitelisted
- Check internet connection

**"Authentication failed"**
- Verify username and password in `.env` file
- Ensure user exists in MongoDB Atlas Database Access

**"ENOTFOUND"**
- Check cluster address is correct
- Verify DNS resolution is working

## Database Collections

The system uses the following Mongoose models that will create collections in MongoDB:

- **users** - User accounts (admin, agent, employee, tenant, seeker)
- **properties** - Property listings with units support
- **leases** - Lease agreements
- **payments** - Payment records
- **maintenance** - Maintenance requests
- **notifications** - User notifications
- **reviews** - Property reviews
- **receipts** - Payment receipts
- **tenants** - Tenant information

## Testing the Connection

To test the database connection manually:

```bash
cd server
node -e "require('dotenv').config(); const connectDB = require('./src/config/database'); connectDB().then(() => { console.log('✅ Connected!'); process.exit(0); }).catch(err => { console.error('❌ Failed:', err.message); process.exit(1); });"
```

## Environment Variables

Ensure your `server/.env` file contains:

```env
MONGODB_URI=mongodb+srv://User:oyaya@cluster0.m1pa3jf.mongodb.net/sample_mflix?retryWrites=true&w=majority&appName=Cluster0
USE_MOCK_DB=false
```

Set `USE_MOCK_DB=true` to force using the mock database instead of MongoDB Atlas.

## Next Steps

1. **Whitelist Your IP** in MongoDB Atlas Network Access
2. **Verify Database User** has proper permissions
3. **Test Connection** using the command above
4. **Start Server** with `npm start` in the server directory
5. **Monitor Logs** for successful connection message

## Production Considerations

For production deployment:

1. Use environment-specific connection strings
2. Enable MongoDB Atlas backup
3. Set up monitoring and alerts
4. Use IP whitelisting instead of allowing all IPs
5. Rotate database credentials regularly
6. Enable audit logging
7. Configure proper indexes for performance

## Support

If you continue to experience connection issues:
1. Check MongoDB Atlas status page
2. Review MongoDB Atlas logs
3. Verify cluster is running and not paused
4. Contact MongoDB Atlas support if needed
