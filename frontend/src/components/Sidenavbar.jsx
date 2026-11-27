import logo from "../assets/logo.png"
import Sidebaricon from "./Sidebaricon"

function Sidenavbar(){
    return(
        <div className="w-16 md:w-64 bg-[#0C133E] p-2 md:p-10">
            <div className="flex gap-2 items-center fixed">
                <img src={logo} alt="NEXORA Logo" className="w-12 h-12 md:w-15 md:h-15 object-contain brightness-150"/>
                <h1 className="text-white text-xl font-medium hidden md:inline-block">NEXORA</h1>
            </div>
            <div className="mt-10 ml-2 flex flex-col gap-3 md:gap-5 fixed top-14 md:top-32">
                <Sidebaricon title={"Overview"} classicon={"fa-house"} active={true}/>
                <Sidebaricon title={"Project"} classicon={"fa-folder-open"} />
                <Sidebaricon title={"Activity"} classicon={"fa-chart-line"} />
                <Sidebaricon title={"Team"} classicon={"fa-users"} />
                <Sidebaricon title={"Setting"} classicon={"fa-gear"} />
            </div>
        </div>
    )
}

export default Sidenavbar