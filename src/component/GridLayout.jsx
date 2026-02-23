import React, { useEffect, useState } from 'react'

export default function GridLayout() {
    const [count, setCount] = useState(0)
    const [numRandom] = useState(Math.floor(Math.random() * 100));
    useEffect(() => {
        console.log(numRandom)

    }, [])
    const board = [];
    for (let i = 1; i < 101; i++) {
        board.push(i)
    }
    function handelClick(e) {
        if (e.target.id == numRandom) {
            e.target.className = 'border-white border hover:scale-105  bg-fuchsia-600 text-amber-50'
            return
        }
        else {
            e.target.className = 'after:content-["x"] after:text-red-500 after:ml-5  after:text-4xl border-white border hover:scale-105 bg-black '
            setCount(count + 1)
        }
    }

    return (

        <div className='bg-blue-950 h-200 w-200 justify-self-center justify-center'>
            <div className='flex justify-self-center justify-center'>
                <p className='text-4xl text-amber-50'>Find the Secret Color!</p>
                <p className='border h-8 w-8 m-2 bg-fuchsia-600'></p>
            </div>


            <div className='grid grid-cols-10 h-150 w-150 justify-self-center gap-1'>
                {board.map((num) => (
                    <div onClick={handelClick} id={num} key={num} className='border-white border hover:scale-105 bg-black text-amber-50'></div>

                ))}
            </div>
            <div className='m-4'>
                <p className='text-5xl text-amber-50 justify-self-center'>Clicks {count}</p>
            </div>
        </div>

    )
}
