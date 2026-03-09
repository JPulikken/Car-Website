const User = require('../models/User');
const Car = require('../models/Car');
const Dealer = require('../models/Dealer');
const TestDrive = require('../models/TestDrive');

// Admin login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // For demo purposes, accept admin/admin123
    if (username === 'admin' && password === 'admin123') {
      const token = 'admin-token-' + Date.now();
      res.json({ 
        success: true, 
        token, 
        user: { username: 'admin', role: 'admin' } 
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get dashboard statistics
exports.getStats = async (req, res) => {
  try {
    const carCount = await Car.countDocuments();
    const dealerCount = await Dealer.countDocuments({ isActive: true });
    const testDriveCount = await TestDrive.countDocuments();
    const pendingTestDrives = await TestDrive.countDocuments({ status: 'pending' });
    
    res.json({
      cars: carCount,
      dealers: dealerCount,
      testDrives: testDriveCount,
      pendingTestDrives
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Seed initial data
exports.seedData = async (req, res) => {
  try {
    // Check if data already exists
    const existingCars = await Car.countDocuments();
    if (existingCars > 0) {
      return res.json({ message: 'Data already seeded' });
    }

    // Seed cars
    const cars = [
      {
        name: 'Creta',
        tagline: 'Bold. Wild. Iconic.',
        price: 1199000,
        category: 'SUV',
        fuelType: 'Petrol',
        transmission: 'Manual/Automatic',
        mileage: '16.8 km/l',
        engine: '1.5L U2 CRDi',
        power: '115 PS',
        torque: '144 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/creta/creta-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800'
        ],
        features: {
          infotainment: ['8-inch touchscreen', 'Apple CarPlay', 'Android Auto', 'Voice commands'],
          safety: ['6 airbags', 'ABS with EBD', 'ESC', 'Rear parking sensors', '360 camera'],
          connectivity: ['Bluelink', 'Remote start', 'Geo-fencing'],
          comfort: ['Leather seats', 'Sunroof', 'Cooled glovebox', 'Wireless charging']
        },
        description: 'The Hyundai Creta is a subcompact crossover SUV that has become a household name in India.',
        isFeatured: true,
        isLatest: true,
        isElectric: false
      },
      {
        name: 'Venue',
        tagline: 'Style redefined. Tech upgraded.',
        price: 799000,
        category: 'Sub-compact SUV',
        fuelType: 'Petrol',
        transmission: 'Manual/Automatic',
        mileage: '17.5 km/l',
        engine: '1.2L Kappa',
        power: '83 PS',
        torque: '114 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/venue/venue-exterior-1.jpg',
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'
        ],
        features: {
          infotainment: ['8-inch touchscreen', 'Apple CarPlay', 'Android Auto'],
          safety: ['4 airbags', 'ABS with EBD', 'ESC', 'Rear parking sensors'],
          connectivity: ['Bluelink', 'Voice commands'],
          comfort: ['Leather seats', 'Sunroof', 'Cooled glovebox']
        },
        description: 'The Venue is India\'s first connected subcompact SUV.',
        isFeatured: true,
        isLatest: false,
        isElectric: false
      },
      {
        name: 'Verna',
        tagline: 'Elevate your drive.',
        price: 1095000,
        category: 'Sedan',
        fuelType: 'Petrol',
        transmission: 'Manual/Automatic',
        mileage: '17.7 km/l',
        engine: '1.5L Gamma',
        power: '115 PS',
        torque: '144 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/verna/verna-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800'
        ],
        features: {
          infotainment: ['10.25-inch touchscreen', 'Apple CarPlay', 'Android Auto', '8-speaker sound system'],
          safety: ['6 airbags', 'ABS with EBD', 'ESC', '360 camera', 'Blind spot monitor'],
          connectivity: ['Bluelink', 'Remote start', 'OTA updates'],
          comfort: ['Leather seats', 'Sunroof', 'Ventilated seats', 'Wireless charging']
        },
        description: 'The Verna is a premium sedan that offers sophistication and performance.',
        isFeatured: true,
        isLatest: true,
        isElectric: false
      },
      {
        name: 'Exter',
        tagline: 'Defy the ordinary.',
        price: 699000,
        category: 'Micro SUV',
        fuelType: 'Petrol',
        transmission: 'Manual/Automatic',
        mileage: '19.4 km/l',
        engine: '1.2L Kappa',
        power: '83 PS',
        torque: '114 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/exter/exter-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800'
        ],
        features: {
          infotainment: ['8-inch touchscreen', 'Apple CarPlay', 'Android Auto'],
          safety: ['4 airbags', 'ABS with EBD', 'ESC', 'Rear parking sensors'],
          connectivity: ['Bluelink'],
          comfort: ['Leather seats', 'Sunroof']
        },
        description: 'The Exter is a micro SUV that combines rugged design with modern features.',
        isFeatured: false,
        isLatest: true,
        isElectric: false
      },
      {
        name: 'Alcazar',
        tagline: 'Every ride is grand.',
        price: 1699000,
        category: '7-seater SUV',
        fuelType: 'Diesel',
        transmission: 'Manual/Automatic',
        mileage: '16.3 km/l',
        engine: '2.0L U2 CRDi',
        power: '159 PS',
        torque:  '350 Nm',
        seating: 7,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/alcazar/alcazar-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'
        ],
        features: {
          infotainment: ['10.25-inch touchscreen', 'Apple CarPlay', 'Android Auto', 'Premium sound system'],
          safety: ['6 airbags', 'ABS with EBD', 'ESC', '360 camera', 'Blind spot monitor'],
          connectivity: ['Bluelink', 'Remote start'],
          comfort: ['Leather seats', 'Panoramic sunroof', 'Ventilated seats', 'Captain seats']
        },
        description: 'The Alcazar is a premium 7-seater SUV for the modern Indian family.',
        isFeatured: true,
        isLatest: false,
        isElectric: false
      },
      {
        name: 'i20',
        tagline: 'Think. Feel. Drive.',
        price: 719000,
        category: 'Premium Hatchback',
        fuelType: 'Petrol',
        transmission: 'Manual/Automatic',
        mileage: '19.8 km/l',
        engine: '1.2L Kappa',
        power: '83 PS',
        torque: '114 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/i20/i20-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800'
        ],
        features: {
          infotainment: ['10.25-inch touchscreen', 'Apple CarPlay', 'Android Auto', 'Wireless charging'],
          safety: ['6 airbags', 'ABS with EBD', 'ESC', 'Rear parking sensors'],
          connectivity: ['Bluelink'],
          comfort: ['Leather seats', 'Sunroof', 'Cooled glovebox']
        },
        description: 'The i20 is a premium hatchback that offers style and performance.',
        isFeatured: false,
        isLatest: false,
        isElectric: false
      },
      {
        name: 'Grand i10 Nios',
        tagline: 'New age. New name.',
        price: 599000,
        category: 'Hatchback',
        fuelType: 'Petrol',
        transmission: 'Manual/Automatic',
        mileage: '20.7 km/l',
        engine: '1.2L Kappa',
        power: '83 PS',
        torque: '114 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/nios/nios-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'
        ],
        features: {
          infotainment: ['8-inch touchscreen', 'Apple CarPlay', 'Android Auto'],
          safety: ['2 airbags', 'ABS with EBD', 'Rear parking sensors'],
          connectivity: [],
          comfort: ['Leather steering', 'Cooled glovebox']
        },
        description: 'The Grand i10 Nios is a feature-rich hatchback for everyday driving.',
        isFeatured: false,
        isLatest: false,
        isElectric: false
      },
      {
        name: 'Tucson',
        tagline: 'World class. Indian heart.',
        price: 2999000,
        category: 'Premium SUV',
        fuelType: 'Petrol/Diesel',
        transmission: 'Automatic',
        mileage: '12.5 km/l',
        engine: '2.0L Nu',
        power: '156 PS',
        torque: '192 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/tucson/tucson-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
        ],
        features: {
          infotainment: ['10.25-inch touchscreen', 'Apple CarPlay', 'Android Auto', 'Premium sound system'],
          safety: ['6 airbags', 'ABS with EBD', 'ESC', '360 camera', 'Blind spot monitor'],
          connectivity: ['Bluelink', 'Remote start', 'OTA updates'],
          comfort: ['Leather seats', 'Panoramic sunroof', 'Ventilated seats', 'Wireless charging']
        },
        description: 'The Tucson is a global premium SUV now made in India.',
        isFeatured: true,
        isLatest: false,
        isElectric: false
      },
      {
        name: 'Ioniq 5',
        tagline: 'Future is electric.',
        price: 4599000,
        category: 'Electric SUV',
        fuelType: 'Electric',
        transmission: 'Automatic',
        mileage: '631 km/charge',
        engine: 'Electric Motor',
        power: '217 PS',
        torque: '350 Nm',
        seating: 5,
        images: [
          'https://www.hyundai.com/content/dam/hyundai/in/en/data/floorplan/ioniq5/ioniq5-exterior-banner.jpg',
          'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800'
        ],
        features: {
          infotainment: ['12.3-inch touchscreen', 'Apple CarPlay', 'Android Auto', 'Premium sound system'],
          safety: ['6 airbags', 'ABS with EBD', 'ESC', '360 camera', 'Advanced ADAS'],
          connectivity: ['Bluelink', 'Remote start', 'V2L technology'],
          comfort: ['Leather seats', 'Panoramic sunroof', 'Ventilated seats', 'Zero gravity seats']
        },
        description: 'The Ioniq 5 is Hyundai\'s flagship electric vehicle based on E-GMP platform.',
        isFeatured: true,
        isLatest: true,
        isElectric: true
      }
    ];

    await Car.insertMany(cars);

    // Seed dealers
    const dealers = [
      {
        name: 'Hyundai Mumbai Central',
        address: 'Queen Anne Chambers, 35/37, M Karve Rd, Marine Lines',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400003',
        phone: '+91 22 2204 1234',
        email: 'mumbai.central@hyundai.com'
      },
      {
        name: 'Hyundai Delhi South',
        address: 'Plot No. 54, Nehru Place',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110019',
        phone: '+91 11 2641 1234',
        email: 'delhi.south@hyundai.com'
      },
      {
        name: 'Hyundai Bangalore Indiranagar',
        address: 'No. 310, 100 Feet Road, Indiranagar',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560038',
        phone: '+91 80 2525 1234',
        email: 'bangalore.indiranagar@hyundai.com'
      },
      {
        name: 'Hyundai Chennai Anna Nagar',
        address: 'Plot No. 143, 2nd Avenue, Anna Nagar',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600040',
        phone: '+91 44 2620 1234',
        email: 'chennai.annanagar@hyundai.com'
      },
      {
        name: 'Hyundai Hyderabad Jubilee Hills',
        address: 'Road No. 36, Jubilee Hills',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500033',
        phone: '+91 40 2360 1234',
        email: 'hyderabad.jubilee@hyundai.com'
      },
      {
        name: 'Hyundai Kolkata Park Street',
        address: '21, Park Street Area',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700016',
        phone: '+91 33 2229 1234',
        email: 'kolkata.parkstreet@hyundai.com'
      },
      {
        name: 'Hyundai Pune Koregaon Park',
        address: 'Survey No. 38/1, Koregaon Park',
        city: 'Pune',
        state: 'Maharashtra',
        pincode: '411001',
        phone: '+91 20 2605 1234',
        email: 'pune.koregaon@hyundai.com'
      },
      {
        name: 'Hyundai Ahmedabad SG Highway',
        address: 'Opp. Safal Parisar, SG Highway',
        city: 'Ahmedabad',
        state: 'Gujarat',
        pincode: '380015',
        phone: '+91 79 4020 1234',
        email: 'ahmedabad.sghighway@hyundai.com'
      }
    ];

    await Dealer.insertMany(dealers);

    // Seed variants for some cars
    const creta = await Car.findOne({ name: 'Creta' });
    if (creta) {
      const variants = [
        { carId: creta._id, name: 'E', price: 1199000, fuelType: 'Petrol', transmission: 'Manual', mileage: '16.8 km/l' },
        { carId: creta._id, name: 'S', price: 1349000, fuelType: 'Petrol', transmission: 'Manual', mileage: '16.8 km/l' },
        { carId: creta._id, name: 'SX', price: 1549000, fuelType: 'Petrol', transmission: 'Automatic', mileage: '16.3 km/l' },
        { carId: creta._id, name: 'SX(O)', price: 1749000, fuelType: 'Diesel', transmission: 'Automatic', mileage: '18.5 km/l' }
      ];
      await require('../models/Variant').insertMany(variants);
    }

    res.json({ message: 'Data seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

