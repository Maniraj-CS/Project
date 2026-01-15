import { auth } from "@/auth"
import { connectDb } from "@/util/config/db"
import { DeliveryAssignment, IDeliveryAssignment } from "@/util/model/deliveayAssignment"
import { NextRequest, NextResponse } from "next/server"
import { Order } from "@/util/model/order.model"


async function GET(req: NextRequest, { params }: { params: { id: string } }) {
	try {

		await connectDb()
		const { id } = await params
		const session = await auth()
		const deliveryBoyId = session?.user?.id
		if (!deliveryBoyId) {
			return NextResponse.json({
				message: "unauthroize"
			}, { status: 400 })
		}
  
		const assignment = await DeliveryAssignment.findById(id)

		if (!assignment) {
			return NextResponse.json({
				message: "assignment not found"
			}, { status: 400 })
		}

		if (assignment.status !== "broadcasted") {
			return NextResponse.json({
				message: "assignment should be expired"
			}, { status: 400 })
		}
  
	
		const alreadyAssigned = await DeliveryAssignment.findOne({
			brodcastedTo: deliveryBoyId,
			status: { $nin: ["broadcasted", "completed"] }
		})

		if (alreadyAssigned) {
			return NextResponse.json({
				message: "already assigned to other order"
			}, { status: 400 })
		}

		assignment.assignedTo = deliveryBoyId
		assignment.status = "assigned"
		assignment.acceptedAt = new Date()

		await assignment.save()

		const order = await Order.findById(assignment.order)
		if(!order){
			return NextResponse.json({
				message: "Order not found"
			}, { status: 400 })
		}

		order.assignedDeliveryBoy = deliveryBoyId

		await order.save()

		await DeliveryAssignment.updateMany({
		  	_id : {$ne: assignment._id},
				 brodcastedTo:deliveryBoyId,
				 status:"broadcasted"
				}, 
					{
						$pull:{brodcastedTo: deliveryBoyId}
		
		})

		return NextResponse.json({
			message:"order accepted successfully"
		} , { status: 200 })
		
	} catch (error) {
   return NextResponse.json({
				message: `Oops error occure while accepting order : ${ error }`
			}, { status: 500 })
	}
}

export { GET }