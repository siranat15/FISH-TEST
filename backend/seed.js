const mongoose = require('mongoose');
require('dotenv').config();

const Fish = require('./models/Fish');

// Sample fish data
const fishData = [
    {
        name: 'ปลากัดหม้อ สีแดง',
        description: 'ปลากัดสายพันธุ์หม้อ สีแดงเข้ม สวยงามมาก หางยาวพลิ้วไหว เหมาะสำหรับนักสะสม',
        price: 150,
        stock: 10,
        category: 'ปลากัด',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Halfmoon_Betta.jpg/800px-Halfmoon_Betta.jpg'
    },
    {
        name: 'ปลากัดหม้อ สีน้ำเงิน',
        description: 'ปลากัดสายพันธุ์หม้อ สีน้ำเงินเข้ม ครีบสวย แข็งแรง พร้อมเลี้ยง',
        price: 180,
        stock: 8,
        category: 'ปลากัด',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/HM_Blue_Male.jpg/800px-HM_Blue_Male.jpg'
    },
    {
        name: 'ปลาทอง ออรันดา',
        description: 'ปลาทองสายพันธุ์ออรันดา หัวใหญ่ สีส้มสด ขนาดกลาง สุขภาพดี',
        price: 250,
        stock: 15,
        category: 'ปลาทอง',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Oranda_goldfish.jpg/800px-Oranda_goldfish.jpg'
    },
    {
        name: 'ปลาทอง รันชู',
        description: 'ปลาทอง รันชู พันธุ์ญี่ปุ่น ไม่มีครีบหลัง ตัวกลมน่ารัก สีแดง-ขาว',
        price: 350,
        stock: 5,
        category: 'ปลาทอง',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Ranchu.jpg/800px-Ranchu.jpg'
    },
    {
        name: 'ปลาหางนกยูง หางพัด',
        description: 'ปลาหางนกยูง หางพัดสีสวย หลากสี ตัวผู้หางยาว เลี้ยงง่าย',
        price: 30,
        stock: 50,
        category: 'ปลาหางนกยูง',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Guppy_copance_aquarium.jpg/800px-Guppy_copance_aquarium.jpg'
    },
    {
        name: 'ปลาหางนกยูง โคบร้า',
        description: 'ปลาหางนกยูงสายพันธุ์โคบร้า ลายสวย สีเหลือง-ดำ หายาก',
        price: 80,
        stock: 20,
        category: 'ปลาหางนกยูง',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Guppy_red_male.jpg/800px-Guppy_red_male.jpg'
    },
    {
        name: 'ปลาเทวดา สีเงิน',
        description: 'ปลาเทวดาสีเงิน ลายดำ ตัวใหญ่ ครีบยาวสวยงาม เหมาะสำหรับตู้ใหญ่',
        price: 120,
        stock: 12,
        category: 'ปลาเทวดา',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Pterophyllum_scalare.jpg/800px-Pterophyllum_scalare.jpg'
    },
    {
        name: 'ปลาเทวดา โกลเด้น',
        description: 'ปลาเทวดาสีทอง หายาก สวยมาก ขนาดใหญ่ สุขภาพแข็งแรง',
        price: 200,
        stock: 6,
        category: 'ปลาเทวดา',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Pterophyllum_altum.JPG/800px-Pterophyllum_altum.JPG'
    },
    {
        name: 'ปลาออสก้า ไทเกอร์',
        description: 'ปลาออสก้าลายเสือ สีดำ-ส้ม ตัวใหญ่ ดุดัน ต้องเลี้ยงตู้เดี่ยว',
        price: 450,
        stock: 3,
        category: 'ปลาออสก้า',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Astronotus_ocellatus.jpg/800px-Astronotus_ocellatus.jpg'
    },
    {
        name: 'ปลาออสก้า อัลบิโน่',
        description: 'ปลาออสก้าสายพันธุ์อัลบิโน่ สีขาว-ส้ม หายากมาก สุขภาพดี',
        price: 550,
        stock: 2,
        category: 'ปลาออสก้า',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Astronotus_ocellatus_%28albino%29.jpg/800px-Astronotus_ocellatus_%28albino%29.jpg'
    },
    {
        name: 'ปลานีออน',
        description: 'ปลานีออนเทตร้า สีฟ้า-แดง เล็กน่ารัก เลี้ยงเป็นฝูงสวย ขายเป็นชุด 10 ตัว',
        price: 100,
        stock: 100,
        category: 'ปลาสวยงาม',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Paracheirodon_innesi_1.jpg/800px-Paracheirodon_innesi_1.jpg'
    },
    {
        name: 'ปลาม้าลาย',
        description: 'ปลาม้าลายลายสวย เลี้ยงง่าย ทนทาน เหมาะสำหรับมือใหม่ ขายเป็นชุด 5 ตัว',
        price: 50,
        stock: 80,
        category: 'ปลาสวยงาม',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Zebra_danio.jpg/800px-Zebra_danio.jpg'
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing fish data
        await Fish.deleteMany({});
        console.log('🗑️ Cleared existing fish data');

        // Insert new fish data
        const result = await Fish.insertMany(fishData);
        console.log(`🐟 Added ${result.length} fish to database:`);

        result.forEach((fish, index) => {
            console.log(`   ${index + 1}. ${fish.name} - ฿${fish.price}`);
        });

        console.log('\n✅ Database seeded successfully!');

    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('📤 Disconnected from MongoDB');
    }
}

seedDatabase();
