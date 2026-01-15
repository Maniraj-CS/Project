"use client"
import { getSocket } from '@/util/config/socket'
import { useEffect } from 'react'


const GeoUpdate = ({ userId }: { userId: string }) => {

    let socket = getSocket()
    socket.emit("identity", userId)

    useEffect(() => {
        if (!userId) return

        if (!navigator.geolocation) return
        const watcher =  navigator.geolocation.watchPosition((pos) => {
            const lat = pos.coords.latitude
            const log = pos.coords.longitude

            socket.emit("update-location" , { 
                userId,
                latitude:lat,
                longitude: log
            })
        }, ( error ) => console.log(error) , {enableHighAccuracy: true })
         return () => navigator.geolocation.clearWatch(watcher)

    }, [userId])
    return null
}

export default GeoUpdate
