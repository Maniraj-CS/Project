"use client"

import AdminOrderCart from '@/util/components/other-component/AdminOrderCart'
import { getSocket } from '@/util/config/socket'
import { IOrder } from '@/util/model/order.model'
import axios from 'axios'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const ManageOrders = () => {

  const [orders, setOrders] = useState<IOrder[]>()
  const router =  useRouter()

  useEffect(() => {
    const getOrders = async () => {
      try {

        const result = await axios.get("/api/admin/get-orders")
        setOrders(result.data.orders)
      } catch (error) {
        console.log(error)
      }
    }

    getOrders()
  }, [])

  useEffect((): any => {
     const socket = getSocket()

     socket.on("new-order" , (newOrder) => {
      console.log(newOrder)
         setOrders(prev => [newOrder , ...prev!])
     })

     return () => socket.off("new-order")
  },[])
  return (
    <div className='min-h-screen bg-gray-50 w-full'>
      <div className='fixed top-0 left-0 w-full backdrop-blure-lg
           bg-white/70 shadow-sm border-b z-50'>
        <div className='max-w-3xl mx-auto flex items-center gap-4 px-4 py-3'>
          <button className='p-2 bg-gray-100 rounded-full hover:bg-gray-200 active:scale-95
               transition'
            onClick={() => router.push("/")}
          >
            <ArrowLeft size={24} className='text-green-700'></ArrowLeft>
          </button>
          <h1 className='text-xl font-bold text-gray-800'>My Orders</h1>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 pt-24 pb-16 space-y-8'>
        <div className='space-y-6'>
          {orders?.map((order , i ) => (
             <AdminOrderCart key={i} order={order}></AdminOrderCart>
          ))}
      </div>
      </div>
    </div>
  )
}

export default ManageOrders
