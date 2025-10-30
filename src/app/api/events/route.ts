import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from 'fs'
import { fields } from "@hookform/resolvers/ajv/src/__tests__/__fixtures__/data.js";
import { Field } from "react-hook-form";
import { db } from "@/db/drizzle";
import { eventTable } from "@/db/schema";
import { eventSchema } from "@/lib/zod-schemas/event-schema";


export async function POST(request: NextRequest) {
    try {
        const formdata = await request.formData();
        const imageFile = formdata.get('image') as File;
        const data = Object.fromEntries(formdata.entries())

        if (!imageFile) {
            throw new Error('Image file is empty')
        };

        if (!data) {
            throw new Error('Event Some Fields are required!')
        };

        const { success, data: fields, error } = await eventSchema.safeParseAsync(data)

        if (!success && error) {
            throw new Error('Validation error!')
        };

        const fileName = `${crypto.randomUUID()}-${imageFile.name}`
        const filePath = path.join(process.cwd(), 'public', 'events', fileName);

        const imageUrl = await uploadImage(imageFile, filePath, fileName);

        try {
            const [result] = await db.insert(eventTable).values({ ...fields, image: imageUrl }).returning({
                id: eventTable.id,
                image_url: eventTable.image
            });
            return NextResponse.json({ ...result }, { status: 200 })

        } catch (error) {
            console.error(error instanceof Error ? error?.message : 'Server error')
            throw new Error(error instanceof Error ? error?.message : 'Server Error')
        }

    } catch (error) {
        console.error(error)
        return NextResponse.json(
            {
                message: 'Event Create Fail',
                error: error instanceof Error ? error?.message : 'Server Error'
            }, { status: 400 })
    }
}



export async function uploadImage(file: File, filePath: string, fileName: string, dir?: string) {

    fs.promises.writeFile(filePath, Buffer.from(await file.arrayBuffer()))

    const imageUrl = path.join(dir || 'events', fileName);

    return imageUrl
}