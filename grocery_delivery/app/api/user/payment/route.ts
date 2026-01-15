import { connectDb } from "@/util/config/db";
import { Order } from "@/util/model/order.model";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(
	  process.env.STRIPE_SECRET_KEY!
)

async function POST(req: NextRequest) {
	try {

		await connectDb()
		const {
			userId,
			items,
			paymentMethod,
			totalAmount,
			address
		} = await req.json()

		if (!items || !userId || !paymentMethod || !totalAmount || !address) {
			return NextResponse.json(
				{ message: "Provide more detail" }, { status: 400 })
		}

		const user = await User.findById(userId)
		if (!user) {
			return NextResponse.json(
				{ message: "User not found" }, { status: 400 })
		}

		const newOrder = await Order.create({
			user: user._id,
			items,
			paymentMethod,
			totalAmount,
			address,
		})
  
		const session = await stripe.checkout.sessions.create({
			   payment_method_types:["card"],
						mode:"payment",
						success_url:`${process.env.NEXT_BASE_URL}/user/order-success`,
						cancel_url:`${process.env.NEXT_BASE_URL}/user/order-cancel`,
						 line_items: [
      {
        price_data:{
									currency:"npr",
									product_data:{
										 name:"Snapcart Order Payment"
									},
									unit_amount:totalAmount * 100
								},
        quantity: 1,
      },
    ],
				metadata:{ orderId: newOrder._id.toString()}
		})

		return NextResponse.json(
			{ url: session.url }, { status: 201 })

	} catch (error) {
		return NextResponse.json(
			{ message: ` error from payment route : ${error}` }, { status: 500 })
	}
}


export { POST }