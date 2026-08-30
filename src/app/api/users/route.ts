import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  return NextResponse.json([
    { id: 'usr_123', name: 'Alice Smith', email: 'alice@example.com' }
  ]);
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.name || !body.email) {
    return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
  }

  return NextResponse.json({ id: 'usr_124', name: body.name, email: body.email }, { status: 201 });
}
