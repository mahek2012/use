import React, { useState } from 'react'

const AddUser = () => {
    const[Data, setData]=useState([
        {username:"Aarav Patel",email:"aaravpatel@gamil.com"},
        {username:"Riya Sharma",email:"riyasharma@gamil.com"},
        {username:"Vivan Mehta",email:"vivanmehta@gamil.com"},
    
    ]);

   function Add() {
  let new_arr = [...Data];
  new_arr.push({
    username: "Ananya Gupta",
    email: "ananyaguppta@gmail.com",
  });

  if (Data[3]?.username === "Ananya Gupta") {
    return console.log("not not");
  }

  setData(new_arr);
}


  return (
    <>
    
    <section className="flex flex-wrap items-center gap-6 justify-center py-6 px-8">
       
        {Data.map((data,idx)=>{
            console.log(data);
        return(  
            <div key={idx}>
             <div className="bg-[#555] rounded-xl w-full h-auto max-w-md px-4 py-2 text-center">
            <h1 className="text-2xl bg-[#222] rounded-lg my-2 px-4 py-1">{data.username}</h1>
            <p  className="text-2xl bg-[#222] rounded-lg my-2 px-4 py-1">{data.email}</p>
            </div>
        </div>
        );

     

        })}



          {/* <div className="bg-[#555] rounded-xl w-full h-auto max-w-md px-4 py-2 text-center">
            <h1 className="text-2xl bg-[#222] rounded-lg my-2 px-4 py-1">{Data[1].username}</h1>
            <p  className="text-2xl bg-[#222] rounded-lg my-2 px-4 py-1">{Data[1].email}</p> 

        </div>
           <div className="bg-[#555] rounded-xl w-full h-auto max-w-md px-4 py-2 text-center">
            <h1 className="text-2xl bg-[#222] rounded-lg my-2 px-4 py-1">{Data[2].username}</h1>
            <p  className="text-2xl bg-[#222] rounded-lg my-2 px-4 py-1">{Data[2].email}</p> 

        </div> */}
    </section>


    <button className="bg-orange-400 active:scale-95  max-w-sm py-2 px-4 rounded-xl translate-x-9/2 " onClick={Add}>Add Rendom User</button>
    </>
  )
}

export default AddUser
