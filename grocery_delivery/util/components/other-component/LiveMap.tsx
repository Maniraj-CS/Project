"use client"

import { MapContainer, Marker, Polyline, Popup, TileLayer } from "react-leaflet"
import { ILocation } from "../deliverycomp/DeliveryBoyDasBord"
import L, { LatLngExpression } from "leaflet"
import "leaflet/dist/leaflet.css"

type LiveMapProps = {
  userLocation: ILocation
  deliveryLocation: ILocation
}

function LiveMap({ userLocation, deliveryLocation }: LiveMapProps) {

  const deliveryBoyIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/128/9561/9561688.png",
    iconSize: [45, 45]
  })

  const userIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/128/7720/7720752.png",
    iconSize: [45, 45]
  })

  const center =  [userLocation.latitude , userLocation.longitude]

  const linePositions = deliveryLocation && userLocation
  ? [
    [userLocation.latitude , userLocation.longitude],
    [deliveryLocation.latitude , deliveryLocation.longitude]
  ] : []

  return (
    <div className="w-full h-125 rounded-xl overflow-hidden shadow relative">
      <MapContainer center={center as LatLngExpression} zoom={13} scrollWheelZoom={true}
        className="w-ful h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[userLocation.latitude , userLocation.longitude]} icon={userIcon}>
          <Popup>delivery Address</Popup>
        </Marker>

        {
           deliveryLocation && <Marker position={[deliveryLocation.latitude ,  deliveryLocation.longitude]}
           icon={deliveryBoyIcon}>
             <Popup>delivery boy</Popup>
           </Marker>
        }

        <Polyline positions={linePositions as any} color="green">
         
        </Polyline>
      </MapContainer>
    </div>
  )
}

export default LiveMap
