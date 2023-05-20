import React, { useEffect, useState } from "react";

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/search?';

export default function SearchAdres(props){
    const { position, setPosition } = props;
    const [address, setAddress] = useState("");
    const [valueAddress, setValueAddress] = useState("");
    const [listPlace, setListPlace] = useState([])

    useEffect(()=>{
        const params = {
            q: address,
            format: 'json',
            addressdetails: 1,
            polygon_geojson: 0
        };

        const queryString = new URLSearchParams(params).toString();
        const requestOption = {
            method: "GET",
            redirect: "follow"
        };

        fetch(`${NOMINATIM_BASE_URL}${queryString}`, requestOption)
            .then((response)=> response.text())
            .then((result)=>{
                console.log(JSON.parse(result))
                setListPlace(JSON.parse(result))
            })
            .catch((err)=>console.log("err: ", err))
    },[address])

    return (
        <div>
            <div>
                <input type="text" value={valueAddress} onChange={(e)=>{setAddress(e.target.value), setValueAddress(e.target.value)}} />
            </div>
            <div>
                {listPlace.map((item)=>{
                   return(
                    <ul key={item.osm_id} style={{listStyle:"none", listStyleImage: "url('./src/assets/iconMarker/douar.png')"}}>
                        <li onClick={()=>{setValueAddress(item.display_name), setPosition(item), setListPlace([])}}>{item.display_name}</li>
                    </ul>
                   ) 
                })
                }   
            </div>
        </div>
    )
}