import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet'
function Map() {
    return ( 
        <>
            <MapContainer center={[31.630, -7.99]} zoom={13} className='h-screen' scrollWheelZoom={true}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[51.505, -0.09]}>
                    <Popup>
                    A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
                <Marker position={[31.630, -7.99]}>
                    <Popup>
                        Morocco
                    </Popup>
                </Marker>
            </MapContainer>
        </>
     );
}

export default Map;