import { connectDb } from "@/util/config/db";
import emitEventHandler from "@/util/config/emitEventhandler";
import { DeliveryAssignment } from "@/util/model/deliveayAssignment";
import { Order } from "@/util/model/order.model";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";



async function POST(req: NextRequest, { params }: { params: { orderId: string } }) {
	try {

		await connectDb()
		const { orderId } = await params
		const { status } = await req.json()
		const order = await Order.findById(orderId)
			.populate("user")
			.populate("items.grocery")
		if (!order) {
			return NextResponse.json({
				message: "Order Id missmatch"
			}, { status: 400 })
		}

		order.status = status

		let delivaryBoyPlayload: any = []

		if (status === "out of delivery" && !order.assignement) {
			const { latitude, longitude } = order.address

			const nearyByDelivaryBoys = await User.find({
				role: 'deliveryBoy',
				location: {
					$near: {
						$geometry: { type: "Point", coordinates: [Number(longitude), Number(latitude)] },
						$maxDistance: 10000
					}
				}
			})
   
			console.log(nearyByDelivaryBoys)
			const nearById = nearyByDelivaryBoys.map((b) => b._id)
			const busyIds = await DeliveryAssignment.find({
				assignedTo: { $in: nearById },
				status: { $nin: ["broadcasted", "completed"] }
			}).distinct("assignedTo")
			const busyIdSet = new Set(busyIds.map(b => String(b)))

			const availableDelivaryBoys = nearyByDelivaryBoys.filter(
				b => !busyIdSet.has(String(b._id))
			)

			const candidates = availableDelivaryBoys.map(b => b._id)

			if (candidates.length === 0) {
				await order.save()
				await emitEventHandler("order-status-update" , { orderId: order._id , status: order.status})
				return NextResponse.json({
					message: "delivary boy not available currently"
				}, { status: 200 })
			}

			const deliveryAssignment = await DeliveryAssignment.create({
				order: order._id,
				brodcastedTo: candidates,
				status: "broadcasted"
			})
   
			await deliveryAssignment.populate("order")

			for(const boysId of candidates){
				 const boy = await User.findById(boysId)
					if(boy?.socketId){
						await emitEventHandler("new-assignment" , 
							deliveryAssignment,
							boy.socketId
						) 
					}
			}
			order.assignement = deliveryAssignment._id

			delivaryBoyPlayload = availableDelivaryBoys.map(b => {

				return {
					name: b.name,
					id: b._id,
					mobile: b.mobile,
					latitude: b?.location?.coordinates[1],
					longitude: b?.location?.coordinates[0]
				}
			})

			await order.save()
			if (deliveryAssignment) {
				await deliveryAssignment.populate("order")
			}
		}

		await order.save()
		await order.populate("user")
  await emitEventHandler("order-status-update" , { orderId: order._id , status: order.status})

		return NextResponse.json({
			assignment: order.assignement?._id,
			availableBoy: delivaryBoyPlayload
		}, { status: 200 })

	} catch (error) {
		console.error("Error in update-order-status:", error)
		return NextResponse.json({
			message: `error from update-order-status failed : ${error instanceof Error ? error.message : String(error)}`
		}, { status: 500 })
	}
}

export { POST }