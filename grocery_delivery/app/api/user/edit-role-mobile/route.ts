import { auth } from "@/auth";
import { connectDb } from "@/util/config/db";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";

async function POST(req: NextRequest) {
	try {

		await connectDb()
		const { role, mobile } = await req.json()
		const session = await auth();
		const user = await User.findOneAndUpdate({ email: session?.user?.email }, {
			role,
			mobile
		}, { new: true })

		if (!user) {
			return NextResponse.json({ message: "user not found" }, { status: 400 })
		}

		return NextResponse.json({
			message: user
		}, { status: 200 })

	} catch (error: unknown) {
		if (error instanceof Error) {
			return NextResponse.json({
				message: `error geting while updating role and mobile 
            number : ${error.message}`
			}, { status: 500 })
		} else {
			return NextResponse.json({
				message: `failed role and mobile editing ${error}
            ` }, { status: 500 })
		}
	}
}

export { POST }