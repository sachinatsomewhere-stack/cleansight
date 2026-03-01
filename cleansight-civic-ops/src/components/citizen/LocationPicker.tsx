"use client"

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet"
import { useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
})

export function LocationPicker({ onSelect }: any) {
    const [position, setPosition] = useState<any>(null)

    function MarkerComponent() {
        useMapEvents({
            click(e) {
                setPosition(e.latlng)
                onSelect(e.latlng)
            },
        })

        return position ? <Marker position={position} /> : null
    }

    return (
        <MapContainer
            center={[9.9252, 78.1198]}
            zoom={13}
            className="h-64 rounded-xl"
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <MarkerComponent />
        </MapContainer>
    )
}
