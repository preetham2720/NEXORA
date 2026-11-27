import Profile from "./Profile"
import Search from "./Search"

function Searchbar(){
    return(
        <div className="flex md:gap-40">
            <Search />
            <Profile />
        </div>
    )
}

export default Searchbar