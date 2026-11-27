import Maincard from "./Maincard"

function Mainsub2(){
    return(
        <div className="mt-5 flex flex-col flex-wrap md:flex-row md:justify-between gap-3 md:gap-10">
            <Maincard title={"Projects"} count={"12"} percent={"12"} icon={"fa-folder text-[#4F40F4]"} bg={"bg-[#ECEBFE]"}/>
            <Maincard title={"Tasks completed"} count={"48"} percent={"8"} icon={"fa-circle-check text-[#1DAC82]"} bg={"bg-[#E5F7F1]"}/>
            <Maincard title={"Team members"} count={"8"} percent={"1"} icon={"fa-user-group text-[#0A87FD]"} bg={"bg-[#E4F2FE]"}/>
        </div>
    )
}

export default Mainsub2