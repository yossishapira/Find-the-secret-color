import React from 'react'

export default function GridLayout() {
    
    // const board = [];
    // for (let i = 1; i < 100; i++) {
    //     board, push(i)
    // }

    return (
        <div className='bg-amber-400 h-200 w-200 flex justify-self-center justify-center'>
            <p className='text-4xl'>Find the Secret Color!</p>
            <p className='border h-8 w-8 m-2 bg-cyan-600'></p>

            {/* <div>

            {board.map((num) => {
                <div onClick={handelClick} key={num} className='cell'>

                </div>
            })}
            </div> */}

        </div>
    )
}
