import React, { useEffect, useState } from "react";

export default function Test() {
  const [formData, setFormData] = useState({
    Region: "",
  });

  useEffect(() => {
    let GetData = async () => {
      let response = await fetch("http://127.0.0.1:8000/api/secteurs/", {
        method: "GET",
        headers: {
          'content-type': 'application/json'
        }
      })

      const data = await response.json()
      console.log(data);
    };

    GetData()
  },[]);

  return (
    <>
    <label htmlFor="Region">Region</label><br />
      <input
        className="border border-black"
      type='text'
      name='Region'
      value={formData.Region}
      id='Region'
      onChange={(e) =>
        setFormData((RegionData) => ({
          ...RegionData,
          [e.target.name]: e.target.value,
        }))
      }
    />
    </>
  );
}
