import Main from "./Main"
import Sidenavbar from "./Sidenavbar"

function Dashbord(){
    return(
        <div className="flex min-h-screen">
            <Sidenavbar />
            <Main />
        </div>
    )
}

export default Dashbord