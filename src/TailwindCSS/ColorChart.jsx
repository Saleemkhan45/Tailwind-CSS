import React from 'react'

const ColorChart = () => {
  return (
    <div>
        <h1 className='text-rose-500 text-center'>Hello Tailwind CSS</h1>
        <h2 className='text-lime-500'>javascript Master</h2>
        <h2 className='text-cyan-500 hover:text-stone-500 text-xl'>React Developer</h2>

        <button className='bg-stone-500 rounded m-4 p-2 text-white font-semibold hover:bg-cyan-500'>Submit</button>

       <div className='bg-blue-300 '>
       <p>Box 1</p>
       <p>Box 2</p>
       </div>

       <button className='justify-center'>Click</button>
    </div>
  )
}

export default ColorChart