// app/api/save-login/route.ts
import { NextResponse } from 'next/server';

let logins: { email: string; password: string }[] = [];

export async function POST(req: Request) {
  const { email, password } = await req.json();
  logins.push({ email, password });
  console.log('New login saved:', { email, password });
  return NextResponse.json({ success: true });
}

export async function GET() {
  return NextResponse.json(logins);
}
