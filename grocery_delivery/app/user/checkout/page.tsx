"use client"

import { RootState } from "@/util/redux/store"
import L, { LatLngExpression } from "leaflet"
import { ArrowLeft, Building, CreditCard, CreditCardIcon, Currency, Home, Loader2, LocateFixed, MapPin, Navigation, Phone, Search, Truck, User } from "lucide-react"
import { motion } from "motion/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet"
import { useSelector } from "react-redux"
import "leaflet/dist/leaflet.css"
import { OpenStreetMapProvider } from 'leaflet-geosearch';
import axios from "axios"


const markerIcon = new L.Icon({
	iconUrl: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
	iconSize: [20, 40],
	iconAnchor: [20, 40]
})

const CheckOut = () => {

	const router = useRouter()
	const { userData } = useSelector((state: RootState) => state.user)
	const [address, setAddress] = useState({
		fullName: "",
		mobile: "",
		city: "",
		state: "",
		pinCode: "",
		fullAddress: ""
	})
	const { subtotal, deliveryFee, finalTotal, cartData } = useSelector((state: RootState) => state.cart)
	const [searchLoading, setSearchLoading] = useState(false)
	const [searchQuery, setSearchQuery] = useState("")
	const [position, setPostion] = useState<[number, number] | null>(null)
	const [payment, setPayment] = useState<"cod" | "online">("cod")

	useEffect(() => {

		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition((pos) => {
				const { latitude, longitude } = pos.coords
				setPostion([latitude, longitude])
			}, (error) => { console.log("location errro : ", error) }
				, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 })
		}

	}, [])

	useEffect(() => {

		if (userData) {
			setAddress(prev => ({ ...prev, fullName: userData.name || "", mobile: userData.mobile || "" }))
		}
	}, [userData])

	const DraggableMarker: React.FC = () => {

		const map = useMap()

		useEffect(() => {
			map.setView(position as LatLngExpression, 15, { animate: true })
		}, [position, map])


		return <Marker icon={markerIcon}
			draggable={true}
			position={position as LatLngExpression}
			eventHandlers={{
				dragend: (e: L.LeafletEvent) => {
					const marker = e.target as L.Marker
					const { lat, lng } = marker.getLatLng()
					setPostion([lat, lng])
				}
			}}
		>
		</Marker>
	}

	const handelSearchQuerry = async () => {
		setSearchLoading(true)
		const provider = new OpenStreetMapProvider()
		const results = await provider.search({ query: searchQuery });
		setSearchLoading(false)
		setPostion([results[0].y, results[0].x])
	}

	useEffect(() => {
		const fetchAddress = async () => {
			if (!position) return null
			try {

				const result = await axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${position[0]}&lon=${position[1]}&format=json`)

				console.log(result.data)
				setAddress(prev => ({
					...prev, city: result.data?.address?.city_district
					, state: result.data.address.state, pinCode: result.data.address.country_code,
					fullAddress: result.data.display_name
				}))

			} catch (error) {
				console.log('error : ', error)
			}
		}

		fetchAddress()
	}, [position])

	const CurrentPostion = () => {
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition((pos) => {
				const { latitude, longitude } = pos.coords
				setPostion([latitude, longitude])
			}, (error) => { console.log("location errro : ", error) }
				, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 })
		}
	}

	const handleCod = async () => {
		try {

			if (!position) return null

			const result = await axios.post("/api/user/order", {
				userId: userData?._id,
				items: cartData.map(item => {
					return {
						grocery: item._id,
						quantity: item.quantity
					}
				}),
				paymentMethod: payment,
				totalAmount: finalTotal,
				address: {
					fullName: address.fullName,
					city: address.city,
					state: address.state,
					fullAddress: address.fullAddress,
					mobile: address.mobile,
					longitude: position[1],
					latitude: position[0]
				}
			})

			router.push("/user/order-success")

		} catch (error: any) {
			throw new Error(error)
		}
	}

	const handleOnlineOrder = async () => {
		if (!position) return null;
		try {
			const result = await axios.post("/api/user/payment", {
				userId: userData?._id,
				items: cartData.map(item => {
					return {
						grocery: item._id,
						quantity: item.quantity
					}
				}),
				paymentMethod: payment,
				totalAmount: finalTotal,
				address: {
					fullName: address.fullName,
					city: address.city,
					state: address.state,
					fullAddress: address.fullAddress,
					mobile: address.mobile,
					longitude: position[1],
					latitude: position[0]
				}
			})

			window.location.href= result.data.url

		} catch (error ) {
    console.log(error)
		}
	}

	return (
		<div className='w-[92%] md:w-[80%] mx-auto py-10 relative'>
			<motion.button
				onClick={() => router.push("/user/cart")}
				whileTap={{ scale: 0.97 }}
				className="absolute left-8 top-2 flex items-center gap-2 text-green-700
         hover:text-green-800 font-semibold"
			>
				<ArrowLeft size={16}></ArrowLeft>
				<span>Back to Cart</span>
			</motion.button>

			<motion.h1
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
				className="text-3xl md:text-4xl font-bold text-green-700
         text-center mb-10">CheckOut
			</motion.h1>

			<div className="grid md:grid-cols-2 gap-8">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3 }}
					className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300
					p-6 border border-gray-100"
				>

					<h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
						<MapPin className="text-green-700"></MapPin>
						Delivery Addresh
					</h2>

					<div className="space-y-4">
						<div className="relative">
							<User className="absolute left-3 top-3 text-green-600 " size={18}></User>
							<input
								className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
								type="text" value={address.fullName} onChange={(e) => setAddress(
									prev => ({ ...prev, fullName: e.target.value }))}></input>
						</div>
						<div className="relative">
							<Phone className="absolute left-3 top-3 text-green-600 " size={18}></Phone>
							<input
								className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
								type="text" value={address.mobile} onChange={(e) => setAddress(
									prev => ({ ...prev, mobile: e.target.value }))}></input>
						</div>
						<div className="relative">
							<Home className="absolute left-3 top-3 text-green-600 " size={18}></Home>
							<input
								className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
								placeholder="Full Adress"
								type="text" value={address.fullAddress} onChange={(e) => setAddress(
									prev => ({ ...address, fullAddress: e.target.value }))}></input>
						</div>

						<div className="grid grid-cols-3 gap-3">


							<div className="relative">
								<Building className="absolute left-3 top-3 text-green-600 " size={18}></Building>
								<input
									className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
									placeholder="Add Your City"
									type="text" value={address.city} onChange={(e) => setAddress(
										prev => ({ ...prev, city: e.target.value }))}></input>
							</div>

							<div className="relative">
								<Navigation className="absolute left-3 top-3 text-green-600 " size={18}></Navigation>
								<input
									className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
									placeholder="Add you State"
									type="text" value={address.state} onChange={(e) => setAddress(
										prev => ({ ...prev, state: e.target.value }))}></input>
							</div>

							<div className="relative">
								<Search className="absolute left-3 top-3 text-green-600 " size={18}></Search>
								<input
									className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
									placeholder="Add CountyCode"
									type="text" value={address.pinCode} onChange={(e) => setAddress(
										prev => ({ ...prev, pinCode: e.target.value }))}></input>
							</div>
						</div>

						<div className="flex gap-2 mt-3">
							<input type="text" placeholder="Search city or area...." className="flex-1 border rounded-lg
								p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
								value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
							/>
							<button className="bg-green-600 text-white px-5 rounded-lg hover:bg-green-700
								transition-all font-medium"
								onClick={handelSearchQuerry}
							>{searchLoading ? <Loader2 className="animate-spin" size={16}
							>
							</Loader2> : "Search"}</button>
						</div>

						<div className="relative mt-6 h-82.5 rounded-xl overflow-hidden border border-gray-200
							shadow-inner">
							{position &&
								<MapContainer center={position as LatLngExpression} zoom={13} scrollWheelZoom={true}
									className="w-ful h-full">
									<TileLayer
										attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
										url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
									/>
									<DraggableMarker></DraggableMarker>
								</MapContainer>
							}

							<motion.button
								whileTap={{ scale: 0.92 }}
								onClick={CurrentPostion}
								className="absolute bottom-4 right-4 bg-green-600 text-white shadow-lg
							rounded-full p-3 hover:bg-green-700 transition-all flex items-center justify-center z-999">
								<LocateFixed size={22}></LocateFixed>
							</motion.button>
						</div>

					</div>

				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3 }}
					className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all
					duration-300 p-6 border border-gray-100 h-fit"
				>

					<h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center
					gap-2"
					><CreditCard className="text-green-600">
						</CreditCard> Payment Method</h2>

					<div className="space-y-4 mb-6">
						<button onClick={() => setPayment("online")}
							className={`flex items-center gap-3 w-full border rounded-lg p-3 transition-all
							${payment === "online" ? "border-green-600 bg-green-50 shadow-sm" : "hover:bg-gray-50"}`}>
							<CreditCardIcon></CreditCardIcon>  <span>Pay Onlie (stripe)</span>
						</button>
						<button onClick={() => setPayment("cod")}
							className={`flex items-center gap-3 w-full border rounded-lg p-3 transition-all
							${payment === "cod" ? "border-green-600 bg-green-50 shadow-sm" : "hover:bg-gray-50"}`}>
							<Truck></Truck>  <span>Cash on Delivery</span>
						</button>
					</div>

					<div className="border-t pt-4 text-gray-700 space-y-2 text-sm sm:text-center">
						<div className="flex justify-between">
							<span className="font-semibold">Subtotal</span>
							<span className="font-semibold text-green-600">NRs {subtotal}</span>
						</div>
						<div className="flex justify-between">
							<span className="font-semibold">Delivery Fee</span>
							<span className="font-semibold text-green-600">NRs {deliveryFee}</span>
						</div>
						<div className="flex justify-between font-bold text-lg border-t pt-2">
							<span >Bill</span>
							<span className="font-semibold text-green-600">NRs {finalTotal}</span>
						</div>
					</div>

					<motion.button
						whileTap={{ scale: 0.93 }}
						className="w-full mt-6 bg-green-600 text-white py-3 rounded-full hover:bg-green-700 
						transition-all font-semibold "
						onClick={() => {
							if (payment == "cod") {
								handleCod()
							} else {
								handleOnlineOrder()
							}
						}}
					>
						{payment === "cod" ? "Place Order" : "Pay & Place Order"}
					</motion.button>

				</motion.div>
			</div>
		</div>
	)
}

export default CheckOut
