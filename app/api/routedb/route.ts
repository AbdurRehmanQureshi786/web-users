import { NextResponse } from "next/server";
import { pool } from "../../lib/db";

export async function POST(req: Request) {
  const { full_name, email, age } = await req.json();

  const result = await pool.query(
    "INSERT INTO users (full_name, email, age) VALUES ($1, $2, $3) RETURNING *",
    [full_name, email, age]
  );

  return NextResponse.json(result.rows[0], { status: 201 });
}

export async function GET() {
  const result = await pool.query("SELECT * FROM users");
  return NextResponse.json(result.rows);
}
