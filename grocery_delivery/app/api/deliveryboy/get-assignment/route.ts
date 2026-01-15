import { auth } from "@/auth"
import { connectDb } from "@/util/config/db"
import { DeliveryAssignment } from "@/util/model/deliveayAssignment"
import { NextResponse } from "next/server"


async function GET(){
  try {

    await connectDb()
    const session = await auth()

    const  assignment = await DeliveryAssignment.find({
        brodcastedTo: session?.user?.id,
        status: "broadcasted"
    }).populate("order")

    return NextResponse.json({
        assignment
    } , { status: 200 })
    
  } catch (error) {
     return NextResponse.json({
         message:`errro form get-assignment of deliveryboy : ${error}`
    } , { status: 500 })
  }
}

export { GET }