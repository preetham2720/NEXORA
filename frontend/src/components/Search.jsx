function Search(){
    return(
        <div className="flex-1">
            <div className="bg-[#ECEDFE] p-2 rounded-lg items-center w-full gap-2 hidden md:flex">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Search anything..." className="grow outline-0" />
            </div>
        </div>
    )
}

export default Search