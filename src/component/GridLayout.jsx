import React, { useState } from 'react'

export default function GridLayout() {
    const numRandom = Math.floor(Math.random() * 100);
    const board = [];
    for (let i = 1; i < 101; i++) {
        board.push(i)
    }
    function handelClick(e) {
        console.log(e.target);
        e.target.class = 'after:content-["x"] after:text-red-500 after:ml-6 '

    }


    return (
        <div className='bg-blue-950 h-200 w-200 justify-self-center justify-center'>
            <div className='flex justify-self-center justify-center'>
                <p className='text-4xl text-amber-50'>Find the Secret Color!</p>
                <p className='border h-8 w-8 m-2 bg-fuchsia-600'></p>
            </div>

            <div className='grid grid-cols-10 h-150 w-150 justify-self-center gap-1'>
                {board.map((num) => (
                    <div onClick={handelClick} key={num} className='border-white border hover:scale-105 bg-black '></div>
                
                ))}
            </div>
        </div>

    )
}
