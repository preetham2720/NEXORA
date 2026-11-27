import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom";

function Loginpage(){
    const navigate = useNavigate();
    const[passview,setpassview] = useState(true);
    const [emailerror, setemailerror] = useState(false);
    const [passerror, setpasserror] = useState(false);
    const [email, setemail] = useState("");
    const [pass, setpass] = useState("");
    const [islogin,setlogin] = useState("");
    var emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function handlepassview(){
        setpassview(!passview)
    }

    function validateEmail(e){
        setlogin("");
        let value = e.target.value
        setemail(value)
        const isEmailValid = value.trim() !== "" && emailregex.test(value.trim());
        setemailerror(!isEmailValid)
    }

    function validatePass(e){
        setlogin("");
        let value = e.target.value
        setpass(value)
        const isPassValid = value.length >= 5;
        setpasserror(!isPassValid)
    }

    function signin(){
        const isEmailValid = email.trim() !== "" && emailregex.test(email.trim());
        const isPassValid = pass.length >= 5;

        setemailerror(!isEmailValid);
        setpasserror(!isPassValid);

        if (isEmailValid && isPassValid) {
            const login = axios.post("https://nexora-backend-mu.vercel.app/login",{mail:email,pass:pass});
            login.then((data) => {
                if(data.data){
                    navigate("/dashboard")
                }else{
                    setlogin("Incorrect email or password. Please try again.")
                }
            }).catch(() => {
                setlogin(" Please try again.")
            })
        }
    }

    return(
        <div className="bg-[#faf9fd] basis-full py-10 flex flex-col justify-center items-start px-7">
            <h2 className="text-2xl md:text-4xl font-semibold flex items-center gap-3">Welcome back <i className="fa-solid fa-hand-spock" style={{"color": "#ffcc43"}}></i></h2>
            <p>Sign in to your NEXORA account</p>
            <div className="mt-10 w-full">
                <div className={`border-2 rounded-lg p-2 w-full flex items-center ${emailerror ? "border-red-400" : "border-gray-200 focus-within:border-purple-400"} `}>
                    <i className="fa-regular fa-envelope mr-4 text-2xl"></i>
                    <input onChange={validateEmail} type="text" placeholder="Email address" className="grow outline-none bg-transparent"/>
                </div>
                <div className="min-h-6">
                    {emailerror && (
                        <p className="text-red-500 text-xs flex items-center gap-1">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            Please enter a valid email address
                        </p>
                    )}
                </div>
            </div>

            <div className="w-full">
                <div className={`border-2 rounded-lg p-2 w-full flex items-center ${passerror ? "border-red-400" : "border-gray-200 focus-within:border-purple-400"} `}>
                    <i className="fa-solid fa-lock mr-4 text-2xl"></i>
                    <input onChange={validatePass} type={passview?"password":"text"} placeholder="Password" className="grow outline-none bg-transparent"/>
                    <i onClick={handlepassview} className={`fa-regular ${passview ? "fa-eye" : "fa-eye-slash"} hover:cursor-pointer`}></i>
                </div>
                <div className="min-h-6">
                    {passerror && (
                        <p className="text-red-500 text-xs flex items-center gap-1">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            Password must be at least 5 characters
                        </p>
                    )}
                </div>
                
            </div>

            <div className="w-full min-h-16">
            {islogin &&
                <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                    <p className="text-red-600 text-sm flex items-center gap-2">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        {islogin}
                    </p>
                </div>
            }
            </div>
            <div className="w-full flex justify-center">
                <button onClick={signin} className="bg-[#a77ff7] text-white w-1/3 p-2 rounded-lg mt-16 hover:bg-[#503ae1] cursor-pointer">Sign in <i className="fa-solid fa-arrow-right-long text-sm text-white"></i></button>
            </div>
        </div>
    )
}

export default Loginpage