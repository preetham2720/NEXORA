import img from "../assets/login.png"
import logo from "../assets/logo.png"
import loginlaptop from "../assets/loginlaptop.png"

function Loginimg(){
    return(
        <div className="basis-1/3 md:basis-3/4 bg-cover bg-right p-10 relative" style={{backgroundImage:`url(${img})`}}>
            <div className="absolute left-0 top-0 w-full h-full bg-black opacity-50 z-0"></div>
            <div className="relative flex flex-col justify-between">
                <div>
                    <div className="flex gap-2 items-center">
                        <img src={logo} alt="NEXORA Logo" className="w-20 h-20 object-contain brightness-150"/>
                        <h1 className="text-white text-2xl font-medium">NEXORA</h1>
                    </div>
                    <h2 className="text-white m-2.5 text-3xl font-medium hidden md:block">Make space for what <span className="text-[#a77ff7]">matters.</span></h2>
                    <p className="text-white ml-2.5 md:m-2.5">Organize, Collaborate, Grow.</p>
                </div>
                <img src={loginlaptop} alt=""  className="w-full object-contain hidden md:block"/>
            </div>
        </div>
    )
}

export default Loginimg