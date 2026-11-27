function Profile(){
    return(
        <div className="flex items-center gap-2 hover:bg-[#24b1ff] p-2 rounded-lg hover:cursor-pointer">
            <i className="fa-solid fa-circle-user font-medium text-lg md:text-2xl"></i>
            <h3 className="font-medium text-xs md:text-sm">Arihant Jain <i className="fa-solid fa-chevron-down"></i></h3>
        </div>
    )
}

export default Profile