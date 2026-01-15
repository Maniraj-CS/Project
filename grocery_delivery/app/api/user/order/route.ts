import { connectDb } from "@/util/config/db";
import emitEventHandler from "@/util/config/emitEventhandler";
import { Order } from "@/util/model/order.model";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";

async function POST(req : NextRequest){
   try {

    await connectDb()
    const {
        userId , 
        items , 
        paymentMethod , 
        totalAmount,
        address
    } =  await req.json()

    if(!items || !userId || !paymentMethod || !totalAmount || !address){
         return NextResponse.json(
            {message:"Provide more detial"} , { status : 400})
    }

    const user = await User.findById(userId)
    if(!user){
        return NextResponse.json(
            {message:"User not fonund "} , { status : 400})
    }

    const newOrder = await Order.create({
        user: user._id,
        items,
        paymentMethod,
        totalAmount,
        address,
   })
    
    await emitEventHandler("new-order" , newOrder)
    return NextResponse.json(
            {message:"Orderd Placed"} , { status : 201})

   } catch (error) {
    return NextResponse.json(
            {message:` error from order route : ${error}`} , { status : 500})
   }
}


export { POST }