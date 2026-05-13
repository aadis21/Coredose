import bcrypt from 'bcrypt';

export const users = [
  {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@coredose.com',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'superadmin',
  },
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    passwordHash: bcrypt.hashSync('password123', 10),
    role: 'customer',
  },
];
