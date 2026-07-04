import React, { useState } from 'react'

const Hero = () => {

   const [title , setTitle] = useState('')
   const [details , setDetails] = useState('')
   const [notes, setNotes] = useState([])

   function  submitHandler(e) {
      console.log("Form submited by", title);
      e.preventDefault();
      const copyNotes = [...notes];
      copyNotes.push({ title, details})
      setNotes(copyNotes)
      console.log(notes);
      localStorage.setItem("data", JSON.stringify(copyNotes))


      setTitle('')
      setDetails('')

   }
   function clearNote(){
      setDetails('')
      setTitle('')
   }



   function deleteNotes(idx){
      console.log("id is" , idx)
      const deleteNotes = [...notes]
      deleteNotes.splice(idx, 1)
      setNotes(deleteNotes)

      localStorage.setItem("data" , JSON.stringify(notes))
   }


   const newData = JSON.parse(localStorage.getItem("data")) || []
   console.log("Final notes", newData)

  return (

    <div className=' min-h-screen bg-linear-to-r bg-gray-800 to-blue-900'>

          <div className='h-screen flex'>

            <div className='left h-full w-1/2 text-white'>
            <h3 className='ml-20 mt-20 text-5xl font-bold'>📝Create your <br/> <span
            className='text-cyan-500'>Well organized Notes</span></h3>

            <form className='flex p-10 justify-center flex-col gap-10 ml-10 mt-10'
            onSubmit = {(e) => {
               submitHandler(e)
            }}>

            <input
                 type='text'
                 placeholder='Enter Title Here.....'
                 className='border outline-none border-white px-4 py-5 rounded w-full' 
                  value={title}
                  onChange={(e) => {
                     setTitle(e.target.value)
                  }}
                 />

            <textarea
                   name=''
                   id=''
                   placeholder='Enter Notes Description'
                   className='border outline-none border-white px-4 py-2 rounded w-full h-40'
                   value={details}
                   onChange={(e) => {
                      setDetails(e.target.value)
                   }}>

            </textarea>   

            <div className='flex gap-5'>
              
            <button className='px-4 w-full py-5  font-bold active:scale-95 rounded-xl 
            bg-blue-900 hover:scale-105 duration-300 hover:bg-linear-to-r from-gray-700 to-blue-800'>Create Note</button>
            <button
            onClick={clearNote}
             className='px-4 w-full py-5  font-bold active:scale-95 rounded-xl
              bg-blue-900 hover:scale-105 duration-300 hover:bg-linear-to-r from-gray-700 to-blue-800'>Clear Note</button>  
            </div>

            </form>

            </div>



            <div className='right h-full w-1/2 flex justify-center items-center'>

                <div className='h-[60%] w-[60%] rounded-full overflow-hidden '>
                  <img className='h-full w-full cover'
                  src='https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGJvb2t8ZW58MHx8MHx8fDA%3D' alt='notes image' />

                </div>

            </div>

          </div>

          <h3 className='text-4xl text-cyan-500 text-center'>Recent Notes ......</h3>
          <div className='bg-linear-to-r from-gray-800 to-blue-900 p-10 flex gap-10 flex-wrap justify-center'>


              {newData.map((task, idx) => {
               return  <div key={idx} className='card w-1/4 h-70 bg-white rounded-xl px-4 py-4 '>
                  <p className='text-2xl font-bold text-green-800 pb-3'>{task.title}</p>
                  <div className='flex justify-between flex-col h-[80%]'>
                     <p className='text-xl '>{task.details}</p>
                     <button
                     className='bg-red-400 rounded outline-none border-none active:scale-95'
                     onClick={()=>{
                        deleteNotes(idx)  
                     }}
                     >Delete</button>
                  </div>
                  

               </div>
              
              })}

          </div>

    </div>

  );
}




export default Hero