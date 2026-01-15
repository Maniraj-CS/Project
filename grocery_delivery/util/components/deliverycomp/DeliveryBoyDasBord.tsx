"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { div } from "motion/react-client"
import { IDeliveryAssignment } from "@/util/model/deliveayAssignment"
import { getSocket } from "@/util/config/socket"
import { useSelector } from "react-redux"
import { RootState } from "@/util/redux/store"
import LiveMap from "../other-component/LiveMap"

export interface ILocation {
	latitude: number
	longitude: number
}
const DeliveryBoyDasBoard = () => {

	const [assignment, setAssignment] = useState<IDeliveryAssignment[]>()
	const { userData } = useSelector((state: RootState) => state.user)
	const [activeOrder, setActiveOrder] = useState<any>(null)
	const [userLocation, setUserLocation] = useState<ILocation>({
		latitude: 0,
		longitude: 0
	})
	const [deliveryBoyLocation, setDeliveryBoyLocation] = useState<ILocation>({
		latitude: 0,
		longitude: 0
	})
	const featchAssignment = async () => {
		try {
			const result = await axios.get("/api/deliveryboy/get-assignment")
			setAssignment(result.data.assignment)
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {

		const socket = getSocket()
		if (!userData?._id) return

		if (!navigator.geolocation) return
		const watcher = navigator.geolocation.watchPosition((pos) => {
			const lat = pos.coords.latitude
			const log = pos.coords.longitude
			setDeliveryBoyLocation({ latitude: lat, longitude: log })
			socket.emit("update-location", {
				userId: userData._id,
				latitude: lat,
				longitude: log
			})
		}, (error) => console.log(error), { enableHighAccuracy: true })
		return () => navigator.geolocation.clearWatch(watcher)

	}, [userData?._id])


	useEffect((): any => {
		const socket = getSocket()
		socket.on("new-assignment", (deliveryAssignment) => {
			setAssignment(prev => [...prev!, deliveryAssignment])
		})

		return () => socket.off("new-assignment")
	}, [])

	const handleAccept = async (id: string) => {
		try {
			const result = await axios.get(`/api/deliveryboy/assignment/${id}/get-assignment`)

			console.log(result.data)
		} catch (error) {
			console.log(error)
		}
	}

	const featchCurrentOrder = async () => {
		try {
			const result = await axios.get("/api/deliveryboy/current-order")
			if (result.data.active) {
				setActiveOrder(result.data.assignment)
				setUserLocation({
					latitude: result.data.assignment.order.address.latitude,
					longitude: result.data.assignment.order.address.longitude
				})
			}
		} catch (error) {
			console.log(error)
		}
	}

	useEffect(() => {
		featchAssignment()
		featchCurrentOrder()
	}, [userData])

	if (activeOrder && userLocation) {
		return (
			<div className="p-4 pt-30 min-h-screen bg-gray-50">
				<div className="max-w-3xl mx-auto">
					<h1 className="text-2xl font-bold text-green-700 mb-2">Active Delivery</h1>
					<p className="text-gray-600 text-sm mb-4">order #{activeOrder.order._id.toString().slice(-6)}</p>

					<div className="rounded-xl border shadow-lg overflow-hidden mb-6">
						<LiveMap userLocation={userLocation} deliveryLocation={deliveryBoyLocation}></LiveMap>
					</div>
				</div>
			</div>
		)
	}


	return (
		<div className="w-full min-h-screen bg-gray-50 p-4">
			<div className="max-w-3xl mx-auto">
				<h2 className="text-2xl font-bold mt-30 mb-7.5">
					Delivery Assignment
				</h2>
				{assignment?.map(a => (
					<div key={a._id?.toString()}
						className="p-5 bg-white rounded-xl shadow mb-4 border"
					>
						<p><b>Order Id</b> #{a.order._id?.toString().slice(-6)}</p>
						<p className="text-gray-600">{a.order.address.fullAddress}</p>

						<div className="flex gap-3 mt-4">
							<button onClick={() => handleAccept(a?._id?.toString()!)}
								className="flex-1 bg-green-600 text-white py-2 rounded-lg">Accept</button>
							<button className="flex-1 bg-red-600 text-white py-2 rounded-lg">Reject</button>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default DeliveryBoyDasBoard
