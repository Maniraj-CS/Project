import { auth } from "@/auth";
import { uplodeOnCloudinary } from "@/util/config/cloudinary";
import { connectDb } from "@/util/config/db";
import { Grocery } from "@/util/model/grocery.model";
import { NextRequest, NextResponse } from "next/server";



async function POST(req: NextRequest) {

    try {

        await connectDb();

        const session = await auth();

        if (session?.user?.role !== "admin") {
            return NextResponse.json({
                message: "You are not admin"
            }, { status: 400 })
        }

        const formData = await req.formData();
        const name = formData.get("name") as string
        const category = formData.get("category") as string
        const unit = formData.get("unit") as string
        const price = formData.get("price") as string
        const file = formData.get("image") as Blob
        let imageUrl;
        if (file) {
            imageUrl = await uplodeOnCloudinary(file)
        }
        const grocery = await Grocery.create({
            name,
            price,
            category,
            unite:unit,
            image: imageUrl
        })
          console.log(grocery)
        return NextResponse.json({
            grocery
        }, { status: 200 })

    } catch (error) {
        console.error("Error inserting grocery:", error);
        return NextResponse.json({
            message: `Oops error occur while inserting grocery : ${error}`
        }, { status: 500 })
    }

}

export { POST }