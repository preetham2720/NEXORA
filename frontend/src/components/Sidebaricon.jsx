function Sidebaricon(Prop){
    return(
        <p className={`group relative text-white text-lg ${Prop.active? "bg-[#4c37dc]": "hover:bg-[#24b1ff]"} p-2 rounded-lg hover:cursor-pointer flex justify-center md:justify-start items-center gap-2`}>
            <i className={`fa-solid ${Prop.classicon}`}></i>
             <span className="absolute left-full ml-3 bg-[#0C133E] text-white text-sm px-3 py-2 rounded-md whitespace-nowrap invisible opacity-0 group-active:opacity-100 group-active:visible md:hidden z-10">
                {Prop.title}
            </span>
            <span className="hidden md:inline-block">{Prop.title}</span>
        </p>
    )
}


export default Sidebaricon