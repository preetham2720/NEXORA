import graph from "../assets/graph.jpg"

function Mainsub3(){
    return(
        <div className="mt-10 rounded-lg p-3 flex flex-col" style={{"boxShadow": "rgba(0, 0, 0, 0.16) 0px 1px 4px"}}>
            <h2 className="text-2xl font-black text-center">Weekly Activity</h2>
            <img src={graph} alt="graph" className="mt-2 rounded-lg w-full h-80 object-fill"/>
        </div>
    )
}

export default Mainsub3