import { useContext, useEffect, useState } from "react"
import { useMapEvents } from "react-leaflet"
import { Marker,Popup } from "react-leaflet"


export default function LocationMarker({childToParent}) {
    
    const [markers, setMarkers] = useState([]);
  
    const map = useMapEvents({
      click(e) {
        const newMarker = e.latlng
        setMarkers([newMarker]);
        { childToParent(newMarker) }
      }
    })

  return (
    <div>
      {markers.map((marker, index) => 
        <Marker key={index} position={marker}>
          <Popup>you marked here</Popup>
        </Marker>
      )}
    </div>
  )
}