import { connectDb } from "@/util/config/db";
import { Order } from "@/util/model/order.model";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)


async function POST( req : NextRequest){
   
     const sig = req.headers.get("stripe-signature");
     const rawBody = await req.text()
     let event;
     try {

        event = stripe.webhooks.constructEvent(
            rawBody,
            sig!,
            process.env.STRIPE_WEBHOOK_SECRET_KEY!
        )

       
        
     } catch (error : any) {
         throw new Error(error)
     }
      
     
     if(event?.type === "checkout.session.completed"){
         const session = event.data.object
         await connectDb()
         
         const orderId : mongoose.Types.ObjectId = new mongoose.Types.ObjectId(session?.metadata?.orderId)
         console.log(orderId)
         await Order.findOneAndUpdate({ _id: orderId }, {
            isPaid: true
         })

         
     }

     return NextResponse.json({received: true },{status: 200})
}

export { POST }