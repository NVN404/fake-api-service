import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const role = searchParams.get('role');

  return NextResponse.json([
    { id: 'usr_123', name: 'Alice Smith', email: 'alice@example.com', role: role || 'admin', status: status || 'active' }
  ]);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  if (!body.name || !body.email || !body.role) {
    return NextResponse.json({ error: 'Name, email, and role are required' }, { status: 400 });
  }

  return NextResponse.json({
    id: 'usr_124',
    name: body.name,
    email: body.email,
    role: body.role,
    status: 'active'
  }, { status: 201 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
  }

  return NextResponse.json({ success: true, deletedId: id }, { status: 200 });
}
