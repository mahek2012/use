import React, { useState } from 'react'

const ChangeUser = () => {
    const [Data, setData] = useState({
        photo: "https://images.unsplash.com/photo-1575936123452-b67c3203c357?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D",
        username: "Test User",
        role: "Tester",
        email: "test@gmail.com",
        background : "bg-teal-500"
    });


    // only change username and photo
    function Change() {
  let new_obj = { ...Data }; // object copy
  if (Data.username === "Test User 1") {
    new_obj.username = "Test User 2";
    new_obj.photo =
      "https://i.pinimg.com/736x/58/9e/3c/589e3ce10709639af07b6fcc20d7097c.jpg";
      new_obj.background = "bg-purple-050"
    setData(new_obj);
  } else {
    new_obj.username = "Test User 1";
    new_obj.photo =
      "https://media.istockphoto.com/id/671598060/photo/on-a-road-trip.jpg?s=1024x1024&w=is&k=20&c=6V_hyPoTX7pFM4OS45KlEn9fy8aWoa1M-KLc_2ISpmo=";
      new_obj.background = "bg-teal-500"
    setData(new_obj);
  }
}

  return (
    <>
    <section className="flex items-center  justify-center mt-20">
        <div className={`w-full h-auto max-w-md rounded-2xl px-6 py-4 ${Data.background} text-center font-bold shadow-xl shadow-amber-200 flex flex-col gap-2`}>
            <img 
            src={Data.photo} 
            alt="photo"
            className="w-44 h-44 object-cover rounded-full  my-5 mx-auto" />
            <h1 className="text-2xl bg-teal-700 hover:bg-teal-400 text-center px-4 py-1 rounded-lg" >{Data.username}</h1>
            <h2 className="text-2xl bg-teal-700 hover:bg-teal-400 text-center px-4 py-1 rounded-lg">{Data.role}</h2>
            <p className="text-2xl bg-teal-700 hover:bg-teal-400 text-center px-4 py-1 rounded-lg">{Data.email}</p>
            <button className="w-full text-center py-1 px-4 bg-orange-500 hover:scale-95 hover:bg-pink-500 rounded-xl" onClick={Change}>Change User</button>
        </div>
    </section>
    </>
  )
}

export default ChangeUser
