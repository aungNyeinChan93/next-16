import { NextRequest, NextResponse } from 'next/server';



export async function POST(request: NextRequest) {
    // const formData = await request.formData();
    // const data = Object.fromEntries(formData.entries())

    const body = await request.json();
    return NextResponse.json({ body }, { status: 200 })
}



export async function GET(request: NextRequest) {
    const { users } = await fetch(`https://dummyjson.com/users`).then(res => res.json());

    return NextResponse.json({ users }, { status: 200 })
}