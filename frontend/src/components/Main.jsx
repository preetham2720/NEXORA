import Mainsub1 from "./Mainsub1"
import Mainsub2 from "./Mainsub2"
import Mainsub3 from "./Mainsub3"
import Searchbar from "./Searchbar"

function Main(){
    return(
        <div className="p-4 flex-1">
            <Searchbar />
            <Mainsub1 />
            <Mainsub2 />
            <Mainsub3 />
        </div>
    )
}

export default Main