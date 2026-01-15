import { connectDb } from "@/util/config/db"
import { User } from "@/util/model/user.model"
import bcrypt from "bcryptjs"
import { NextRequest, NextResponse } from "next/server"

async function POST(req: NextRequest) {

	try {

		const { name, email, password } = await req.json()

		if (!name || !email || !password) {
			return NextResponse.json({
				message: "All fields must be required"
			}, { status: 400 })
		}

		if (password.length < 6) {
			return NextResponse.json({
				message: "Password must be at least 6 digits"
			}, { status: 400 })
		}

		await connectDb();

		const existUser = await User.findOne({ email })

		if (existUser) {
			return NextResponse.json({
				message: "User already exist"
			}, { status: 400 })
		}

		const hashPassword = await bcrypt.hash(password, 10)

		const user = await User.create({
			name,
			email,
			password: hashPassword
		})

		return NextResponse.json({
			message: user
			
		}, { status: 200 })


	} catch (error: unknown) {
		if (error instanceof Error) {
			return NextResponse.json({
				message: `register error : ${error.message}`
			}, { status: 500 })
		} else {

			return NextResponse.json({
				message: `register error : ${error}`
			}, { status: 500 })

		}
	}

}



export {
	POST
}