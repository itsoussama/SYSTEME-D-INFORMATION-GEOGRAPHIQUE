import { MapContainer, TileLayer, Marker, Popup, useMap} from "react-leaflet";
import "./Map.css"
import LocationMarker from "./LocationMarker";
import { createContext, useContext, useEffect, useState } from "react";
import { currentLocation } from "../DataEntry/action/FormSteps";
// import { currentLocation } from "../DataEntry/action/update/FormSteps";

export const LiveLocation = createContext({liveLocation:false, setLiveLocation:()=>{}})


function FlyToPosition(props){
    const {position} = props;
    // console.log(props)
    // console.log("ok")
    const map = useMap();

    useEffect(()=>{
        if(position) {
            map.flyTo(
                L.latLng(position?.lat, position?.lon),
                map.getZoom(),
                {animate: true}
            )
        }
    }, [position])

    return null;
}

function ButtonFlyTo(){

    const map = useMap();
    // const [coord, setCoord] = useState([]);
    let { setCurLoc } = useContext(currentLocation)
    let {setLiveLocation} = useContext(LiveLocation)
    
    useEffect(() => {
      if (!map) return;
        var button = L.control();
      button.onAdd = function () {
          this._div = L.DomUtil.create("div");
        const buttonElement = `<div class="btnWrapper">
        <button type="button" class="inline-block rounded-full bg-fieldDrab-500 text-white active:bg-fieldDrab-600 z-10 px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-primary-700 transition duration-150 ease-in-out hover:bg-primary-accent-100 focus:bg-primary-accent-100 focus:outline-none focus:ring-0 active:bg-primary-accent-200">
        Click me to localate
        </button>
        </div>`;
        
        this._div.innerHTML = buttonElement;
          this._div.onclick = function (e) {
            e.stopPropagation()
            const onSuccess = (location) =>{
              const latitude = location.coords.latitude;
              const longitude= location.coords.longitude
                map.flyTo(L.latLng(latitude, longitude), map.getZoom(), { animate: true })
                // setCoord([latitude, longitude])
                // console.log(live);
                setLiveLocation(true)
                setCurLoc({ latitude: latitude, longitude: longitude })

            }
            navigator.geolocation.getCurrentPosition(onSuccess)
        }
        return this._div;

      };

      button.addTo(map);

      // return () => map.remove(button);
    }, [map]);

    // const onSuccess = (location) =>{
    //     setCoord([location.coords.latitude, location.coords.longitude])
    // }
    // navigator.geolocation.getCurrentPosition(onSuccess)

    // return (coord.length && 
    //     <Marker position={coord}>
    //         <Popup>your location here</Popup>
    //     </Marker>
    //     );
}


export default function MapForm({childToParent1, pos}) {
    const position = pos;
    // console.log("pos",{position})
    // console.log("position",pos)
    const locationSelected = [pos?.lat, pos?.lon];
    const [coordinate, setCoordinate] = useState({
        lat: "",
        lng: ""
    });
    const [liveLocation, setLiveLocation] = useState(false)
    let value = { liveLocation, setLiveLocation }
    const {curLoc} = useContext(currentLocation)

    
    const childToParent = (coord) => {
        setCoordinate({
            lat: coord.lat,
            lng: coord.lng
        })

        {childToParent1(coord)}
    }

    useEffect(() => {
        setCoordinate({
            lat: null,
            lng: null
        })
        // setLiveLocation(false)
        
    }, [pos])
    
    useEffect(() => {
        setLiveLocation(false)
    },[locationSelected])

    
    return (<>  
        <MapContainer className="mapForm relative" center={[31.5333312, -8.7666636]} zoom={9} scrollWheelZoom={true} >
            <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            />
            {/* <Marker position={[31.5333312, -8.7666636]}>
                <Popup>
                province chichaoua.
                </Popup>
            </Marker> */}
            {position && !coordinate.lat && (
                <Marker position={locationSelected} >
                    <Popup>
                        {position.display_name}
                    </Popup>
                </Marker>
            )
}
            {/* to fly to the position of the typed address */}
            <FlyToPosition position={position} />

            {/* Component of click marker */}
            {!liveLocation &&<LocationMarker childToParent={childToParent} />}
            
            {/* to determine your location */}
            <LiveLocation.Provider value={value}>
                <ButtonFlyTo />
            </LiveLocation.Provider>

        </MapContainer>
        </> 
     );
}

