import { connectDb } from "@/util/config/db";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";



async function POST(req: NextRequest) {
    try {

        await connectDb()
        const { userId, socketId } = await req.json()

        const user = await User.findByIdAndUpdate(userId, {
            socketId,
            isOnline: true

        })

        if (!user) {
            return NextResponse.json({
                message: "User not found",
            }, { status: 400 })
        }

        return NextResponse.json({
            success: true
        }, { status: 200 })

    } catch (error) {
        return NextResponse.json({
            message: "Oops error occure while updating socketId and IsOnline",
            error,
        }, { status: 500 })
    }
}

export { POST }