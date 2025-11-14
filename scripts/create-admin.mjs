import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { users } from '../drizzle/schema.js';
import { eq } from 'drizzle-orm';
import 'dotenv/config';
import readline from 'readline';

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function createAdmin() {
  console.log('\n🔐 Admin User Creation Tool\n');
  console.log('This will create an admin user account for accessing the admin dashboard.\n');

  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL is not set in environment variables');
    process.exit(1);
  }

  try {
    // Connect to database
    const connection = await mysql.createConnection(process.env.DATABASE_URL);
    const db = drizzle(connection);

    // Get user input
    const email = await question('Enter admin email: ');
    const name = await question('Enter admin name: ');

    if (!email || !name) {
      console.error('\n❌ Email and name are required');
      rl.close();
      process.exit(1);
    }

    // Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      console.log('\n⚠️  User with this email already exists.');

      if (existingUser[0].role === 'admin') {
        console.log('   This user is already an admin!');
        rl.close();
        process.exit(0);
      }

      const promote = await question('\n   Would you like to promote them to admin? (y/n): ');

      if (promote.toLowerCase() === 'y' || promote.toLowerCase() === 'yes') {
        await db
          .update(users)
          .set({ role: 'admin' })
          .where(eq(users.id, existingUser[0].id));

        console.log('\n✅ User promoted to admin successfully!');
        console.log(`   Name: ${existingUser[0].name}`);
        console.log(`   Email: ${existingUser[0].email}`);
        console.log(`   Role: admin`);
      } else {
        console.log('\n   Operation cancelled.');
      }

      rl.close();
      process.exit(0);
    }

    // Generate a unique openId for the admin user
    const openId = `admin_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    // Create new admin user
    await db.insert(users).values({
      openId,
      email,
      name,
      loginMethod: 'manual',
      role: 'admin',
    });

    console.log('\n✅ Admin user created successfully!');
    console.log(`   Name: ${name}`);
    console.log(`   Email: ${email}`);
    console.log(`   Role: admin`);
    console.log('\n⚠️  IMPORTANT: This user was created directly in the database.');
    console.log('   You will need to set up authentication separately or update');
    console.log('   this user\'s openId after they sign up through OAuth.\n');

    rl.close();
    await connection.end();
    process.exit(0);

  } catch (error) {
    console.error('\n❌ Error creating admin user:', error.message);
    rl.close();
    process.exit(1);
  }
}

createAdmin();
