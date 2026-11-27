import Loginimg from "./components/Loginimg"
import Loginpage from "./components/Loginpage"

function App(){
    return(
        <div className="min-h-screen flex justify-center items-center bg-[#d8e3fd] p-4">
            <div className="w-full max-w-5xl rounded-xl overflow-hidden flex flex-col md:flex-row shadow-lg bg-white sm:text-base">
                <Loginimg />
             <Loginpage />
            </div>
        </div>
    )
}

export default App