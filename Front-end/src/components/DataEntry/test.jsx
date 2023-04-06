import React, { useState } from "react";

export default function test() {
  const [formData, setFormData] = useState({
    Region: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/", {
      method: "GET",
    });
  });

  return (
    <input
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
  );
}
