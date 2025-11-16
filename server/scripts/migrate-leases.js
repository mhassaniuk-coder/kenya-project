// server/scripts/migrate-leases.js
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Lease = require('../src/models/Lease');
const Tenant = require('../src/models/Tenant');


async function migrateLease() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Update all leases without createdBy
    const leasesWithoutCreator = await Lease.find({ createdBy: { $exists: false } });
    console.log(`Found ${leasesWithoutCreator.length} leases without createdBy`);
    
    for (const lease of leasesWithoutCreator) {
      // Try to find who created it from the tenant record
      const tenant = await Tenant.findOne({ lease: lease._id });
      if (tenant && tenant.createdBy) {
        lease.createdBy = tenant.createdBy;
        await lease.save();
        console.log(`✅ Updated lease ${lease._id} with createdBy from tenant`);
      } else if (lease.agent) {
        // Fallback: use agent as creator
        lease.createdBy = lease.agent;
        await lease.save();
        console.log(`⚠️ Updated lease ${lease._id} with agent as createdBy (fallback)`);
      }
    }
    
    console.log('✅ Migration complete');
    process.exit(0);
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}

migrateLease();