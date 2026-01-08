const CategorySchema = require("../schema/category.schema");
const CarSchema = require("../schema/car.schema");
const AuthSchema = require("../schema/auth.schema");
require("dotenv").config();
const connectDB = require("../config/db.config");

const seedCars = async () => {
  try {
    await connectDB();

    console.log("Starting seed...");

    // Find or create admin user
    let adminUser = await AuthSchema.findOne({ role: "admin" });

    if (!adminUser) {
      const bcrypt = require("bcryptjs");
      const hash = await bcrypt.hash("admin123", 14);

      adminUser = await AuthSchema.create({
        username: "admin",
        email: "admin@example.com",
        password: hash,
        birth_year: 1990,
        role: "admin",
        isVerified: true,
      });

      console.log("Admin user created:", adminUser.email);
    }

    // Create categories
    const categoriesData = [
      {
        name: "LUXURY",
        description: "Premium luxury vehicles with exceptional comfort and performance",
      },
      {
        name: "SPORTS",
        description: "High-performance sports cars designed for speed and agility",
      },
      {
        name: "SUPER CAR",
        description: "Ultra-high-performance exotic supercars",
      },
      {
        name: "SEDAN",
        description: "Comfortable and elegant sedan vehicles",
      },
      {
        name: "SUV",
        description: "Versatile sport utility vehicles",
      },
    ];

    const categories = [];
    for (const catData of categoriesData) {
      let category = await CategorySchema.findOne({ name: catData.name });
      if (!category) {
        category = await CategorySchema.create({
          ...catData,
          created_by: adminUser._id,
        });
        console.log(`Category created: ${category.name}`);
      }
      categories.push(category);
    }

    // Find luxury category
    const luxuryCategory = categories.find((c) => c.name === "LUXURY");
    const sportsCategory = categories.find((c) => c.name === "SPORTS");
    const superCarCategory = categories.find((c) => c.name === "SUPER CAR");
    const sedanCategory = categories.find((c) => c.name === "SEDAN");
    const suvCategory = categories.find((c) => c.name === "SUV");

    // Cars data
    const carsData = [
      // Chevrolet
      {
        name: "Chevrolet Corvette",
        brand: "Chevrolet",
        model: "Corvette Stingray",
        year: 2024,
        price: 75000,
        color: "Red",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "6.2L V8",
        image_url: "https://example.com/corvette.jpg",
        description:
          "The iconic American sports car with stunning performance and iconic design",
        category_id: sportsCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Chevrolet Camaro",
        brand: "Chevrolet",
        model: "Camaro ZL1",
        year: 2024,
        price: 68000,
        color: "Yellow",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "manual",
        engine: "6.2L Supercharged V8",
        image_url: "https://example.com/camaro.jpg",
        description: "High-performance muscle car with aggressive styling",
        category_id: sportsCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Chevrolet Tahoe",
        brand: "Chevrolet",
        model: "Tahoe High Country",
        year: 2024,
        price: 78000,
        color: "Black",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "5.3L V8",
        image_url: "https://example.com/tahoe.jpg",
        description: "Full-size SUV with premium features and spacious interior",
        category_id: suvCategory._id,
        created_by: adminUser._id,
      },
      // Lamborghini
      {
        name: "Lamborghini Aventador",
        brand: "Lamborghini",
        model: "Aventador SVJ",
        year: 2024,
        price: 550000,
        color: "Green",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "6.5L V12",
        image_url: "https://example.com/aventador.jpg",
        description: "The ultimate supercar with breathtaking performance and design",
        category_id: superCarCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Lamborghini Huracán",
        brand: "Lamborghini",
        model: "Huracán EVO",
        year: 2024,
        price: 320000,
        color: "Orange",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "5.2L V10",
        image_url: "https://example.com/huracan.jpg",
        description: "Perfect blend of performance and everyday usability",
        category_id: superCarCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Lamborghini Urus",
        brand: "Lamborghini",
        model: "Urus Performante",
        year: 2024,
        price: 260000,
        color: "Gray",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.0L Twin-Turbo V8",
        image_url: "https://example.com/urus.jpg",
        description: "The world's first Super SUV with Lamborghini DNA",
        category_id: suvCategory._id,
        created_by: adminUser._id,
      },
      // Bugatti
      {
        name: "Bugatti Chiron",
        brand: "Bugatti",
        model: "Chiron Sport",
        year: 2024,
        price: 3500000,
        color: "Blue",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "8.0L Quad-Turbo W16",
        image_url: "https://example.com/chiron.jpg",
        description: "The pinnacle of automotive engineering and luxury",
        category_id: superCarCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Bugatti Veyron",
        brand: "Bugatti",
        model: "Veyron Super Sport",
        year: 2024,
        price: 2800000,
        color: "Silver",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "8.0L Quad-Turbo W16",
        image_url: "https://example.com/veyron.jpg",
        description: "Legendary supercar that redefined performance limits",
        category_id: superCarCategory._id,
        created_by: adminUser._id,
      },
      // BMW
      {
        name: "BMW M5",
        brand: "BMW",
        model: "M5 Competition",
        year: 2024,
        price: 108000,
        color: "Carbon Black",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.4L Twin-Turbo V8",
        image_url: "https://example.com/bmwm5.jpg",
        description: "Ultimate performance sedan with racing DNA",
        category_id: sedanCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "BMW X7",
        brand: "BMW",
        model: "X7 M60i",
        year: 2024,
        price: 120000,
        color: "White",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.4L Twin-Turbo V8",
        image_url: "https://example.com/bmwx7.jpg",
        description: "Luxury flagship SUV with exceptional comfort",
        category_id: suvCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "BMW 7 Series",
        brand: "BMW",
        model: "760i xDrive",
        year: 2024,
        price: 115000,
        color: "Black",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.4L Twin-Turbo V8",
        image_url: "https://example.com/bmw7.jpg",
        description: "Ultimate luxury sedan with cutting-edge technology",
        category_id: luxuryCategory._id,
        created_by: adminUser._id,
      },
      // Mercedes
      {
        name: "Mercedes-Benz S-Class",
        brand: "Mercedes-Benz",
        model: "S580",
        year: 2024,
        price: 120000,
        color: "Black",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.0L Twin-Turbo V8",
        image_url: "https://example.com/mercedess.jpg",
        description: "The benchmark for luxury sedans worldwide",
        category_id: luxuryCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Mercedes-AMG GT",
        brand: "Mercedes-Benz",
        model: "AMG GT S",
        year: 2024,
        price: 180000,
        color: "Silver",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.0L Twin-Turbo V8",
        image_url: "https://example.com/amggt.jpg",
        description: "Pure performance sports car with Mercedes luxury",
        category_id: sportsCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Mercedes G-Wagon",
        brand: "Mercedes-Benz",
        model: "G63 AMG",
        year: 2024,
        price: 180000,
        color: "Gray",
        mileage: 0,
        fuel_type: "petrol",
        transmission: "automatic",
        engine: "4.0L Twin-Turbo V8",
        image_url: "https://example.com/gwagon.jpg",
        description: "Iconic luxury off-road SUV with commanding presence",
        category_id: suvCategory._id,
        created_by: adminUser._id,
      },
      {
        name: "Mercedes EQS",
        brand: "Mercedes-Benz",
        model: "EQS 580",
        year: 2024,
        price: 135000,
        color: "White",
        mileage: 0,
        fuel_type: "electric",
        transmission: "automatic",
        engine: "Electric Motor",
        image_url: "https://example.com/eqs.jpg",
        description: "The future of luxury electric mobility",
        category_id: luxuryCategory._id,
        created_by: adminUser._id,
      },
    ];

    // Create cars
    let createdCount = 0;
    for (const carData of carsData) {
      const existingCar = await CarSchema.findOne({
        name: carData.name,
        model: carData.model,
      });

      if (!existingCar) {
        await CarSchema.create(carData);
        console.log(`Car created: ${carData.brand} ${carData.model}`);
        createdCount++;
      }
    }

    console.log(`\n✅ Seed completed! Created ${createdCount} new cars.`);
    console.log(`Total categories: ${categories.length}`);
    console.log(`Total cars in database: ${await CarSchema.countDocuments()}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedCars();
