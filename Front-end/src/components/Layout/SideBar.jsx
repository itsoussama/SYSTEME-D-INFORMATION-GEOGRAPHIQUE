import { faHeartPulse, faHome, faHomeLg, faSchoolFlag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

export default function SideBar({deviceRes}) {
  return (
    <>
          <div className={` ${deviceRes? 'hidden': 'block'} overflow-hidden items-center flex-col absolute top-0 space-y-6 left-0 h-full gap-7 py-7 w-16 hover:items-start hover:px-5 hover:w-72 transition-all duration-400 ease-in-out group bg-fieldDrab-50 z-20`}>
        <Link to={'/education'}>
        <div className="flex items-center relative h-fit transition-all ease-in-out gap-3 cursor-pointer">
                  <FontAwesomeIcon className="relative left-2.5 text-fieldDrab-500 bg-fieldDrab-100 rounded-md p-2" icon={faSchoolFlag} size="xl" />
            <span className="absolute left-24 group-hover:left-16 transition-all ease-in-out delay-75 w-max">Secteur Education</span>
              </div>
            </Link>
              <div className="flex items-center relative transition-all ease-in-out gap-3 cursor-pointer">
                  <FontAwesomeIcon className="relative left-2.5 text-fieldDrab-500 bg-fieldDrab-100 rounded-md p-2" icon={faHeartPulse} size="xl" />
                  <span className="absolute left-24 group-hover:left-16 transition-all ease-in-out delay-100 w-max">Secteur Santé</span>
              </div>
              <div className="flex items-center relative h-fit transition-all ease-in-out gap-3 cursor-pointer">
                  <FontAwesomeIcon className="relative left-2.5 text-fieldDrab-500 bg-fieldDrab-100 rounded-md p-2" icon={faHomeLg} size="xl" />
                  <span className="absolute left-24 group-hover:left-16 transition-all ease-in-out delay-150 w-max">Secteur Douars</span>
              </div>
      </div>
    </>
  );
}
