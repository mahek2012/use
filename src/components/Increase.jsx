import React, { useState } from 'react'

const Increase = () => {
 const [number, setnumber] = useState(0);

 // Increase
 function IncreaseNum(){
  setnumber(number + 1);
 }

 // Decrease
 function DecreaseNum(){
  if(number !== 0){
    setnumber(number - 1);
  }
 }

 // Jump +10
 function JumpPlus(){
  setnumber(number + 10);
 }

 // Jump -10
 function JumpMinus(){
  if(number >= 10){
    setnumber(number - 10);
  } else {
    setnumber(0);
  }
 }

  return (
    <>
    <section className="py-15">
    <h1 className="text-4xl text-center font-extrabold">
      Use State === data that can change
    </h1>

    <p className="text-2xl py-3 font-bold text-center">
      Increase And Decrease Counter
    </p>

    <div className="w-52 h-52 border bg-[#555] text-8xl font-extrabold rounded-xl py-2 px-4 flex items-center justify-center text-[#222] mx-auto">
      {number}
    </div>

    <div className="flex justify-center items-center gap-5 mt-5 flex-wrap">

      <button
        className="bg-[#2fac0f] px-4 py-1 rounded-lg w-40 h-10 text-xl text-white"
        onClick={IncreaseNum}
      >
        Increase
      </button>

      <button
        className="bg-[#ee2d2d] px-4 py-1 rounded-lg w-40 h-10 text-xl text-white"
        onClick={DecreaseNum}
      >
        Decrease
      </button>

      <button
        className="bg-[#2954e4] px-4 py-1 rounded-lg w-40 h-10 text-xl text-white"
        onClick={JumpPlus}
      >
        Jump +10
      </button>

      <button
        className="bg-[#913ce0] px-4 py-1 rounded-lg w-40 h-10 text-xl text-white"
        onClick={JumpMinus}
      >
        Jump -10
      </button>

    </div>
    </section>
    </>
  )
}

export default Increase