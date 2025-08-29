const bcrypt = require('bcryptjs');
const { User, Service } = require('../models');

async function seedInitialData() {
  try {
    console.log('🌱 Starting database seeding...');

    // Create admin user
    const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 12);
    const adminUser = await User.findOrCreate({
      where: { email: process.env.ADMIN_EMAIL || 'admin@delightfulpatience.com' },
      defaults: {
        name: 'Admin User',
        email: process.env.ADMIN_EMAIL || 'admin@delightfulpatience.com',
        password: adminPassword,
        role: 'admin',
        isActive: true
      }
    });

    if (adminUser[1]) {
      console.log('✅ Admin user created');
    } else {
      console.log('ℹ️ Admin user already exists');
    }

    // Create services
    const services = [
      // Hair Services
      {
        name: 'Haircut & Style',
        description: 'Professional haircut and styling service',
        category: 'Hair',
        price: 450.00,
        duration: 60,
        sortOrder: 1
      },
      {
        name: 'Hair Color',
        description: 'Full hair coloring service',
        category: 'Hair',
        price: 800.00,
        duration: 120,
        sortOrder: 2
      },
      {
        name: 'Highlights',
        description: 'Professional highlights service',
        category: 'Hair',
        price: 650.00,
        duration: 90,
        sortOrder: 3
      },
      {
        name: 'Balayage',
        description: 'Hand-painted highlights for natural look',
        category: 'Hair',
        price: 1200.00,
        duration: 150,
        sortOrder: 4
      },
      {
        name: 'Hair Treatment',
        description: 'Deep conditioning and repair treatment',
        category: 'Hair',
        price: 350.00,
        duration: 45,
        sortOrder: 5
      },
      {
        name: 'Hair Extensions',
        description: 'Professional hair extensions',
        category: 'Hair',
        price: 1500.00,
        duration: 180,
        sortOrder: 6
      },
      {
        name: 'Blow Dry',
        description: 'Professional blow dry and styling',
        category: 'Hair',
        price: 300.00,
        duration: 45,
        sortOrder: 7
      },
      {
        name: 'Updo',
        description: 'Elegant updo styling',
        category: 'Hair',
        price: 400.00,
        duration: 60,
        sortOrder: 8
      },

      // Nail Services
      {
        name: 'Manicure',
        description: 'Classic manicure service',
        category: 'Nails',
        price: 250.00,
        duration: 45,
        sortOrder: 9
      },
      {
        name: 'Pedicure',
        description: 'Classic pedicure service',
        category: 'Nails',
        price: 300.00,
        duration: 60,
        sortOrder: 10
      },
      {
        name: 'Gel Manicure',
        description: 'Long-lasting gel manicure',
        category: 'Nails',
        price: 350.00,
        duration: 60,
        sortOrder: 11
      },
      {
        name: 'Nail Art',
        description: 'Creative nail art design',
        category: 'Nails',
        price: 200.00,
        duration: 30,
        sortOrder: 12
      },

      // Beauty Services
      {
        name: 'Makeup Application',
        description: 'Professional makeup application',
        category: 'Beauty',
        price: 400.00,
        duration: 60,
        sortOrder: 13
      },
      {
        name: 'Eyebrow Shaping',
        description: 'Professional eyebrow shaping and tinting',
        category: 'Beauty',
        price: 200.00,
        duration: 30,
        sortOrder: 14
      },
      {
        name: 'Eyelash Extensions',
        description: 'Professional eyelash extensions',
        category: 'Beauty',
        price: 600.00,
        duration: 120,
        sortOrder: 15
      },
      {
        name: 'Facial',
        description: 'Rejuvenating facial treatment',
        category: 'Beauty',
        price: 450.00,
        duration: 75,
        sortOrder: 16
      },
      {
        name: 'Waxing',
        description: 'Professional waxing service',
        category: 'Beauty',
        price: 150.00,
        duration: 30,
        sortOrder: 17
      },

      // Bridal Services
      {
        name: 'Bridal Hair & Makeup',
        description: 'Complete bridal hair and makeup package',
        category: 'Bridal',
        price: 1500.00,
        duration: 180,
        sortOrder: 18
      },
      {
        name: 'Bridal Hair Only',
        description: 'Bridal hair styling service',
        category: 'Bridal',
        price: 800.00,
        duration: 120,
        sortOrder: 19
      },
      {
        name: 'Bridal Makeup Only',
        description: 'Bridal makeup application',
        category: 'Bridal',
        price: 700.00,
        duration: 90,
        sortOrder: 20
      },
      {
        name: 'Bridal Party Package',
        description: 'Hair and makeup for bridal party (per person)',
        category: 'Bridal',
        price: 400.00,
        duration: 90,
        sortOrder: 21
      },

      // Skin Services
      {
        name: 'Laser Hair Removal',
        description: 'Professional laser hair removal treatment',
        category: 'Skin',
        price: 800.00,
        duration: 60,
        sortOrder: 22
      },
      {
        name: 'Chemical Peel',
        description: 'Professional chemical peel treatment',
        category: 'Skin',
        price: 600.00,
        duration: 90,
        sortOrder: 23
      },
      {
        name: 'Microdermabrasion',
        description: 'Skin exfoliation and rejuvenation',
        category: 'Skin',
        price: 400.00,
        duration: 60,
        sortOrder: 24
      },
      {
        name: 'Skin Consultation',
        description: 'Professional skin analysis and consultation',
        category: 'Skin',
        price: 200.00,
        duration: 30,
        sortOrder: 25
      }
    ];

    for (const serviceData of services) {
      const [service, created] = await Service.findOrCreate({
        where: { name: serviceData.name },
        defaults: serviceData
      });

      if (created) {
        console.log(`✅ Service created: ${serviceData.name}`);
      } else {
        console.log(`ℹ️ Service already exists: ${serviceData.name}`);
      }
    }

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Admin Login Details:');
    console.log(`Email: ${process.env.ADMIN_EMAIL || 'admin@delightfulpatience.com'}`);
    console.log(`Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    console.log('\n🔗 API Endpoints:');
    console.log('Health Check: http://localhost:5000/api/health');
    console.log('Admin Dashboard: http://localhost:5000/api/admin/dashboard');

  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
}

// Run seeder if called directly
if (require.main === module) {
  require('dotenv').config();
  seedInitialData()
    .then(() => {
      console.log('✅ Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { seedInitialData };
