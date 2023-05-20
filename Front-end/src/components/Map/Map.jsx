import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet'
function Map({position}) {
    return ( 
        <>
            <MapContainer center={position} zoom={13} className='h-screen' scrollWheelZoom={true}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                    <Popup>
                        Morocco
                    </Popup>
                </Marker>
            </MapContainer>
        </>
     );
}

export default Map;