// import Maps from "./Maps";
import { useState } from "react";
import MapForm from './MapForm'
import SearchAdres from './search'

export default function MapFormComplet(){
  const [ position, setPosition] = useState()
  console.log(position);
  return (
      <div style={{display:"flex"}}>
        <div>
          <MapForm position={position} />
        </div>
        <div>
          <SearchAdres position={position} setPosition={setPosition} />
        </div>
      </div>
  )
}