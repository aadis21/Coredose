"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const User_1 = __importDefault(require("./models/User"));
const Product_1 = __importDefault(require("./models/Product"));
const Category_1 = __importDefault(require("./models/Category"));
const Order_1 = __importDefault(require("./models/Order"));
const Review_1 = __importDefault(require("./models/Review"));
const Coupon_1 = __importDefault(require("./models/Coupon"));
const Notification_1 = __importDefault(require("./models/Notification"));
const db_1 = __importDefault(require("./config/db"));
dotenv_1.default.config();
(0, db_1.default)();
const categoriesList = [
    'Creatine', 'Whey Protein', 'Pre Workout', 'Mass Gainer', 'BCAA/EAA',
    'Vitamins', 'Fish Oil', 'Testosterone Support', 'Wellness', 'Hydration',
    'Recovery', 'Performance Stack', 'Strength Stack', 'Accessories'
];
const adjectives = ['Pro', 'Elite', 'Max', 'Ultra', 'Extreme', 'Advanced', 'Core', 'Premium', 'Ignite', 'Surge'];
const flavors = ['Unflavored', 'Chocolate Fudge', 'Vanilla Bean', 'Strawberry Burst', 'Blue Raspberry', 'Fruit Punch', 'Watermelon'];
const generateProducts = (categoryId, categoryName, adminId) => {
    const products = [];
    for (let i = 1; i <= 20; i++) {
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const flavor = flavors[Math.floor(Math.random() * flavors.length)];
        const price = Math.floor(Math.random() * 80) + 19.99;
        products.push({
            user: adminId,
            name: `${categoryName} ${adj} ${i}`,
            slug: `${categoryName.toLowerCase().replace(/ /g, '-')}-${adj.toLowerCase()}-${i}`,
            image: '/images/placeholder.jpg',
            brand: 'CoreDose',
            category: categoryId,
            description: `Premium ${categoryName} designed for extreme athletes. Scientifically dosed with 100% transparency. Contains highly bioavailable ingredients to maximize your performance and recovery.`,
            ingredients: [`Pure ${categoryName}`, 'Natural and Artificial Flavors', 'Sucralose'],
            price: Number(price.toFixed(2)),
            countInStock: Math.floor(Math.random() * 100) + 10,
            rating: Number((Math.random() * (5 - 3.5) + 3.5).toFixed(1)),
            numReviews: Math.floor(Math.random() * 200) + 10,
            flavors: [flavor, flavors[Math.floor(Math.random() * flavors.length)]],
            badges: Math.random() > 0.8 ? ['Best Seller'] : [],
        });
    }
    return products;
};
const importData = async () => {
    try {
        await Order_1.default.deleteMany();
        await Product_1.default.deleteMany();
        await User_1.default.deleteMany();
        await Category_1.default.deleteMany();
        await Review_1.default.deleteMany();
        await Coupon_1.default.deleteMany();
        await Notification_1.default.deleteMany();
        const passwordHash = await bcrypt_1.default.hash('123456', 10);
        const createdUsers = await User_1.default.insertMany([
            { firstName: 'Super', lastName: 'Admin', email: 'superadmin@coredose.com', passwordHash, role: 'superadmin' },
            { firstName: 'Store', lastName: 'Admin', email: 'admin@coredose.com', passwordHash, role: 'admin' },
            { firstName: 'John', lastName: 'Doe', email: 'john@example.com', passwordHash, role: 'customer' },
            { firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', passwordHash, role: 'customer' },
        ]);
        const adminUser = createdUsers[0]._id;
        const customerUser = createdUsers[2]._id;
        // Create Categories
        const categoryDocs = await Category_1.default.insertMany(categoriesList.map(name => ({
            name,
            slug: name.toLowerCase().replace(/ \//g, '-').replace(/ /g, '-'),
            description: `Premium CoreDose ${name} supplements.`,
        })));
        // Create Products programmatically (20 per category)
        let allProducts = [];
        categoryDocs.forEach(cat => {
            const catProducts = generateProducts(cat._id.toString(), cat.name, adminUser.toString());
            allProducts = [...allProducts, ...catProducts];
        });
        const insertedProducts = await Product_1.default.insertMany(allProducts);
        // Create 300+ Reviews randomly
        const reviews = [];
        for (let i = 0; i < 300; i++) {
            const randomProduct = insertedProducts[Math.floor(Math.random() * insertedProducts.length)];
            reviews.push({
                user: customerUser,
                product: randomProduct._id,
                rating: 5,
                comment: "Absolutely amazing product! CoreDose never misses. The transparency and dosing are exactly what I need."
            });
        }
        await Review_1.default.insertMany(reviews);
        // Create Coupons
        await Coupon_1.default.insertMany([
            { code: 'CORE20', discountPercentage: 20, isActive: true, expiryDate: new Date('2026-12-31') },
            { code: 'WELCOME10', discountPercentage: 10, isActive: true, expiryDate: new Date('2027-01-01') },
        ]);
        // Create Notifications
        await Notification_1.default.insertMany([
            { user: customerUser, title: 'Welcome to CoreDose', message: 'Use code WELCOME10 for 10% off.' },
            { user: customerUser, title: 'Order Shipped', message: 'Your latest order has been shipped.' },
        ]);
        console.log('Data Imported successfully into MongoDB Atlas!');
        process.exit();
    }
    catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};
const destroyData = async () => {
    try {
        await Order_1.default.deleteMany();
        await Product_1.default.deleteMany();
        await User_1.default.deleteMany();
        await Category_1.default.deleteMany();
        await Review_1.default.deleteMany();
        await Coupon_1.default.deleteMany();
        await Notification_1.default.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    }
    catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};
if (process.argv[2] === '-d') {
    destroyData();
}
else {
    importData();
}
