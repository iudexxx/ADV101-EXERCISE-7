import { query } from '../../../lib/db';

export async function GET() {
  try {
    const result = await query('SELECT 1 + 1 AS solution');
    return Response.json({ 
      message: 'Database connected successfully!', 
      result: result[0].solution 
    });
  } catch (error) {
    return Response.json({ 
      message: 'Database connection failed', 
      error: error.message 
    }, { status: 500 });
  }
}