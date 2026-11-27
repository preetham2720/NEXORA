function Maincard(Prop){
    return(
        <div className="p-4 flex-1 rounded-lg flex justify-start gap-4" style={{"boxShadow": "rgba(0, 0, 0, 0.16) 0px 1px 4px"}}>
            <p className={`${Prop.bg} rounded-4xl w-10 h-10 flex justify-center items-center`}><i className={`fa-solid ${Prop.icon} text-2xl`}></i></p>
            <div className="flex-1 flex flex-col gap-3">
                <p className="font-medium">{Prop.title}</p>
                <div className="flex justify-between items-center">
                    <h2 className="font-medium text-2xl">{Prop.count}</h2>
                    <p className="text-[#22996F] text-sm"><i className="fa-solid fa-arrow-up text-lg"></i> {Prop.percent}%</p>
                </div>
            </div>
        </div>
    )
}

export default Maincard