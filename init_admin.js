const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

async function main(){
  const host = process.env.DB_HOST || 'localhost';
  const port = process.env.DB_PORT || 3306;
  const user = process.env.DB_USER || 'root';
  const pass = process.env.DB_PASS || '';
  const db = process.env.DB_NAME || 'programmer_dz';
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASS || 'Admin@123';

  const conn = await mysql.createConnection({host, port, user, password: pass});
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${db}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conn.query(`USE \`${db}\``);

  const [rows] = await conn.query('SELECT id FROM users WHERE username = ?', [adminUser]);
  if(rows && rows.length > 0){
    console.log('Admin user already exists.');
    process.exit(0);
  }

  const hash = await bcrypt.hash(adminPass, 10);
  await conn.query('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)', [adminUser, hash, 'admin']);
  console.log(`Inserted admin user: ${adminUser}`);
  await conn.end();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
