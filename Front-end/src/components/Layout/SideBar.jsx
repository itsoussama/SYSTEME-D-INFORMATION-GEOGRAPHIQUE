import { faHeartPulse, faHome, faHomeLg, faSchoolFlag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import { menuBtn } from "../../App";

export default function SideBar({ deviceRes, page }) {
  const { toggelMenu, setToggelMenu } = useContext(menuBtn)
  const [menuVisability, setMenuVisability] = useState(false);
  let menuRef = useRef()
  
  useEffect(() => {
    window.onclick = (e) => {
      if (toggelMenu) {
        if (e.target === menuRef.current) {
          setToggelMenu(true);
        } else {
          setToggelMenu(false);
        }  
      }
    };
  },[menuVisability]);

  useEffect(() => {
    toggelMenu? setMenuVisability(true) : setMenuVisability(false)
    console.log(menuVisability);
  }, [toggelMenu])
  
  return (
    <>
      <div className={`overflow-hidden items-center flex-col absolute top-0 max-md:-translate-x-full ${menuVisability ? 'max-md:translate-x-0' : 'max-md:-translate-x-full'} space-y-6 left-0 h-full gap-7 py-7 px-5 w-72 md:px-0 md:w-16 hover:items-start hover:px-5 hover:w-72 transition-all duration-400 ease-in-out group bg-fieldDrab-50 z-20`} ref={menuRef}>
        {deviceRes?<h1 className="text-xl font-semibold text-fieldDrab-700">{page}</h1> : null}
        
            <Link to={'/education'} className="flex items-center relative h-fit transition-all ease-in-out gap-3 cursor-pointer">
              <FontAwesomeIcon className="relative left-2.5 text-fieldDrab-500 bg-fieldDrab-100 rounded-md p-2" icon={faSchoolFlag} size="xl" />
              <span className="absolute left-16 md:left-24 group-hover:left-16 transition-all ease-in-out delay-75 w-max">Secteur Education</span>
            </Link>
      
              
              <Link to={'/under_contruction'} className="flex items-center relative transition-all ease-in-out gap-3 cursor-pointer">
                <FontAwesomeIcon className="relative left-2.5 text-fieldDrab-500 bg-fieldDrab-100 rounded-md p-2" icon={faHeartPulse} size="xl" />
                <span className="absolute left-16 md:left-24 group-hover:left-16 transition-all ease-in-out delay-100 w-max">Secteur Santé</span>
              </Link>
        
              <Link to={'/under_contruction'} className="flex items-center relative h-fit transition-all ease-in-out gap-3 cursor-pointer">
                  <FontAwesomeIcon className="relative left-2.5 text-fieldDrab-500 bg-fieldDrab-100 rounded-md p-2" icon={faHomeLg} size="xl" />
                  <span className="absolute left-16 md:left-24 group-hover:left-16 transition-all ease-in-out delay-150 w-max">Secteur Douars</span>
              </Link>
      </div>
    </>
  );
}
