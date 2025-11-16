// Mock Database for Demo Purposes
// This provides an in-memory database for testing without requiring MongoDB

class MockDatabase {
    constructor() {
        this.users = [];
        this.properties = [];
        this.tenants = [];
        this.leases = [];
        this.maintenance = [];
        this.payments = [];
        this.receipts = [];
        this.notifications = [];
        this.reviews = [];
        this.analytics = [];
        
        // Seed with sample data
        this.seedData();
    }

    seedData() {
        // Sample users for testing
        this.users.push(
            {
                _id: '1',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@example.com',
                password: '$2a$10$encryptedpasswordhash',
                role: 'tenant',
                phone: '+1234567890',
                address: '123 Main St',
                avatar: null,
                isEmailVerified: true,
                isFirstLogin: false,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: '2',
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@example.com',
                password: '$2a$10$encryptedpasswordhash',
                role: 'agent',
                phone: '+1987654321',
                address: '456 Oak Ave',
                avatar: null,
                isEmailVerified: true,
                isFirstLogin: false,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                _id: '3',
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@househunting.com',
                password: '$2a$10$encryptedpasswordhash',
                role: 'admin',
                phone: '+1555555555',
                address: '789 Admin Blvd',
                avatar: null,
                isEmailVerified: true,
                isFirstLogin: false,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        );

        // Sample properties
        this.properties.push(
            {
                _id: '1',
                name: 'Sunset Apartments',
                address: '123 Sunset Blvd, Los Angeles, CA',
                type: 'apartment',
                units: 12,
                availableUnits: 3,
                rentRange: { min: 1200, max: 2500 },
                amenities: ['Pool', 'Gym', 'Parking', 'Laundry'],
                images: ['/images/property1-1.jpg', '/images/property1-2.jpg'],
                owner: '2',
                status: 'active',
                createdAt: new Date(),
                updatedAt: new Date()
            }
        );

        // Sample notifications
        this.notifications.push(
            {
                _id: '1',
                title: 'Welcome to House Hunting System',
                message: 'Your account has been created successfully!',
                type: 'success',
                userId: '1',
                isRead: false,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        );
    }

    // User operations
    async findUserByEmail(email) {
        return this.users.find(user => user.email === email);
    }

    async findUserById(id) {
        return this.users.find(user => user._id === id);
    }

    async createUser(userData) {
        const newUser = {
            _id: (this.users.length + 1).toString(),
            ...userData,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.users.push(newUser);
        return newUser;
    }

    async updateUser(id, updateData) {
        const userIndex = this.users.findIndex(user => user._id === id);
        if (userIndex === -1) return null;
        
        this.users[userIndex] = {
            ...this.users[userIndex],
            ...updateData,
            updatedAt: new Date()
        };
        return this.users[userIndex];
    }

    // Property operations
    async findProperties(filters = {}) {
        let properties = [...this.properties];
        
        if (filters.type) {
            properties = properties.filter(prop => prop.type === filters.type);
        }
        if (filters.availableUnits) {
            properties = properties.filter(prop => prop.availableUnits > 0);
        }
        
        return properties;
    }

    async findPropertyById(id) {
        return this.properties.find(prop => prop._id === id);
    }

    // Notification operations
    async findNotificationsByUserId(userId) {
        return this.notifications.filter(notif => notif.userId === userId);
    }

    async createNotification(notificationData) {
        const newNotification = {
            _id: (this.notifications.length + 1).toString(),
            ...notificationData,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.notifications.push(newNotification);
        return newNotification;
    }

    // Utility methods
    async generateId() {
        return (Date.now() + Math.random()).toString();
    }

    async countDocuments(collection) {
        return this[collection]?.length || 0;
    }

    // Authentication helper methods
    async validatePassword(plainPassword, hashedPassword) {
        // Mock password validation - in real app this would use bcrypt
        return true;
    }
}

// Create and export singleton instance
const mockDatabase = new MockDatabase();

module.exports = mockDatabase;