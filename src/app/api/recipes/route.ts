import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest) {

    const { recipes } = await fetch(`https://dummyjson.com/recipes`).then(res => res.json());

    return NextResponse.json(recipes, { status: 200 });
}