import React from 'react'

const localstorage = () => {
  const name = "Hemant";


  localStorage.setItem("name" , "vipin")
  localStorage.setItem("name" , name)
  localStorage.setItem("Age" , "10")

  const data = localStorage.getItem("name")
  console.log(data)

  localStorage.removeItem("Age")
  localStorage.setItem("Age" , "10")

  localStorage.clear()

  const user = {
    name = "vipin",
    id : 13
  }

  localStorage.setItem("userdata" , JSON.stringify(user))
  const userData = JSON.parse(localStorage.getItem("userData"))
  console.log(userData);


  return (
    <div>

      

    </div>
  )
}

export default localstorage