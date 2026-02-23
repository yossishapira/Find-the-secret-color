import { useEffect, useState } from 'react'

export default function GridLayout() {
    const [count, setCount] = useState(0)
    const [play, setPlay] = useState(false)
    const [numRandom] = useState(Math.floor(Math.random() * 100));
    useEffect(() => {
        console.log(numRandom)

    }, [])
    const board = [];
    for (let i = 1; i < 101; i++) {
        board.push(i)
    }
    function handelClick(e) {
        if(!play){
            if (e.target.className === 'border-white border hover:scale-105 bg-black text-amber-50') {
                
                if (e.target.id == numRandom) {
                    setPlay(true)
                    e.target.className = 'border-white border bg-fuchsia-600 text-amber-50'
                    
                }
                else {
                    e.target.className = 'flex items-center justify-center after:content-["x"] text-red-500 text-4xl after:absolute border-white border bg-gray-500 '
                    setCount(count + 1)
                }

            }
        }
    }
  
    return (

        <div id='main-div' className='bg-blue-950 h-200 w-200 justify-self-center justify-center'>
            <div className='flex justify-self-center justify-center'>
                <p className='text-4xl text-amber-50 mt-2'>Find the Secret Color!</p>
                <p className='border h-8 w-8 mt-4 bg-fuchsia-600'></p>
            </div>


            <div id='grid-div' className='grid grid-cols-10 h-130 w-140 m-10 justify-self-center gap-1'>
                {board.map((num) => (
                    <div onClick={handelClick} id={num} key={num} className='border-white border hover:scale-105 bg-black text-amber-50'></div>

                ))}
            </div>
            <div >
                <p className='text-5xl text-amber-50 justify-self-center '>Clicks {count}</p>
                {!play ? <p className="text-[#c7b355] font-extrabold text-3xl justify-self-center ">
                    Keep Searching!
                </p> :<>
                    <p className="text-[#5ec755bb] font-extrabold text-3xl justify-self-center">WINER</p>
                    <button onClick={()=>{location.reload()}} className='bg-amber-200 flex justify-self-center mt-3 hover:scale-105 text-3xl rounded-sm'>New game</button>
                </>
                }

            </div>
        </div>

    )
}
