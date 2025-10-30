import { connectMongoDB } from "@/lib/mongoose"
import { NextResponse } from "next/server";



export async function GET() {
    await connectMongoDB();
    return NextResponse.json({ message: "Connection success" })
}