import { auth } from "@/auth";
import { connectDb } from "@/util/config/db";
import { Order } from "@/util/model/order.model";
import { NextRequest, NextResponse } from "next/server";

async function GET(req : NextRequest) {
    try {

        connectDb()
        const session = await auth()

        const orders = await Order.find({user : session?.user?.id})
                              .populate("user assignedDeliveryBoy")
                              .populate("items.grocery")
                              .sort({ createdAt : -1 })

        if(!orders){
            return NextResponse.json({
                message:"order not found"
            }, {status : 400 })
        }

        return NextResponse.json({orders} , {status: 200 })
        
    } catch (error) {
         return NextResponse.json({
            message:`error occur in my-oder page api ${error}`
         } , {status : 500 })
    }
}

export { GET }