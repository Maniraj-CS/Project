import { auth } from "@/auth";
import { connectDb } from "@/util/config/db";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";


async function GET(req: NextRequest) {

    try {

        const session = await auth()
        if (!session || !session.user) {
            return NextResponse.json({
                message: "Invalid Credintial"
            }, { status: 400 })
        }
        await connectDb();

        const user = await User.findOne({
            email: session.user.email
        }).select("-password")

        if (!user) {
            return NextResponse.json({
                message: "User Not Found"
            }, { status: 400 })
        }

        return NextResponse.json({
            user
        }, { status: 200 })

    } catch (error) {
        return NextResponse.json({
            message: `Get error form Me router : ${error}`
        }, { status: 500 })
    }
}


export { GET }