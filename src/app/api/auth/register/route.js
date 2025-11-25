import { hashPassword } from '../../../../lib/auth';
import { query } from '../../../../lib/db';

export async function POST(request) {
  try {
    const { email, password, username } = await request.json();

    // Validation
    if (!email || !password || !username) {
      return Response.json({ message: 'All fields are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return Response.json({ message: 'Password must be at least 6 characters' }, { status: 400 });
    }

    if (username.length < 3) {
      return Response.json({ message: 'Username must be at least 3 characters' }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await query(
      'SELECT id FROM users WHERE email = ? OR username = ?', 
      [email, username]
    );
    
    if (existingUser.length > 0) {
      return Response.json({ message: 'User with this email or username already exists' }, { status: 409 });
    }

    // Create user
    const hashedPassword = await hashPassword(password);
    const result = await query(
      'INSERT INTO users (email, password, username) VALUES (?, ?, ?)',
      [email, hashedPassword, username]
    );

    return Response.json({ message: 'User created successfully' }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return Response.json({ message: 'Internal server error' }, { status: 500 });
  }
}