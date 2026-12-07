import 'dotenv/config';
import { fileURLToPath } from 'url';
import database from '../config/database.js';
import User from '../modules/user/user.model.js';

export const seedSuperAdmin = async () => {
  const existingSuperAdmin = await User.findOne({ isSuperAdmin: true });

  if (existingSuperAdmin) {
    console.log(`Super admin already exists (${existingSuperAdmin.email}). Skipping seed.`);
    return existingSuperAdmin;
  }

  const name = process.env.SUPER_ADMIN_NAME || 'Super Admin';
  const email = (process.env.SUPER_ADMIN_EMAIL || 'superadmin@example.com').toLowerCase().trim();
  const password = process.env.SUPER_ADMIN_PASSWORD || 'SuperAdmin@123';

  const existingByEmail = await User.findOne({ email });
  if (existingByEmail) {
    existingByEmail.role = 'admin';
    existingByEmail.isSuperAdmin = true;
    existingByEmail.isBlock = false;
    await existingByEmail.save();
    console.log(`Existing account promoted to the single super admin (${email}).`);
    return existingByEmail;
  }

  const superAdmin = await User.create({
    name,
    email,
    password,
    role: 'admin',
    isSuperAdmin: true,
    isBlock: false,
  });

  console.log(`Super admin seeded successfully (${superAdmin.email}).`);
  return superAdmin;
};

const isDirectExecution = process.argv[1] === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  (async () => {
    try {
      await database.connect();
      await seedSuperAdmin();
      await database.disconnect();
      process.exit(0);
    } catch (error) {
      console.error('Failed to seed super admin:', error.message);
      process.exit(1);
    }
  })();
}
