import { connectDb } from "@/util/config/db";
import { Order } from "@/util/model/order.model";
import { NextRequest, NextResponse } from "next/server";

async function GET(req : NextRequest) {
    try {

        await connectDb()
        const orders = await Order.find({})
                          .populate("user assignedDeliveryBoy")
                          .populate("items.grocery")
                          .sort({ createdAt : -1 })
        
        return  NextResponse.json({orders} , {status : 200 })
    } catch (error) {
         return NextResponse.json({
            message:`error form getorders in admin api ${error}`
         } , { status : 500 })
    }
}

export { GET }