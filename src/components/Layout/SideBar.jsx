import { faHeartPulse, faHome, faHomeLg, faSchoolFlag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function SideBar() {
  return (
    <>
          <div className='flex overflow-hidden items-center flex-col relative top-0 left-0 h-auto gap-7 py-7 w-16 hover:absolute hover:h-full hover:items-start hover:px-5 hover:w-1/3 transition-all duration-400 ease-in-out group bg-slate-100'>
              <div className="flex relative transition-all ease-in-out gap-3">
                  <FontAwesomeIcon className="absolute left-1/2 -translate-x-1/2 group-hover:relative group-hover:left-0 group-hover:translate-x-0 transition-all ease-in-out duration-400" icon={faHeartPulse} size="xl" />
                  <span className="group-hover:translate-x-0 translate-x-32 transition-all ease-in-out w-max duration-400">Secteur Santé</span>
              </div>
              <div className="flex relative transition-all ease-in-out gap-3">
                  <FontAwesomeIcon className="absolute left-1/2 -translate-x-1/2 group-hover:relative group-hover:left-0 group-hover:translate-x-0 transition-all ease-in-out duration-400" icon={faSchoolFlag} size="xl" />
                  <span className="group-hover:translate-x-0 translate-x-32 transition-all ease-in-out w-max duration-400">Secteur Education</span>
              </div>
              <div className="flex relative transition-all ease-in-out gap-3">
                  <FontAwesomeIcon className="absolute left-1/2 -translate-x-1/2 group-hover:relative group-hover:left-0 group-hover:translate-x-0 transition-all ease-in-out duration-400" icon={faHomeLg} size="xl" />
                  <span className="group-hover:translate-x-0 translate-x-32 transition-all ease-in-out w-max duration-400">Secteur Douars</span>
              </div>
      </div>
    </>
  );
}
