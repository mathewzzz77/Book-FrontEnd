import React, { useState } from 'react'
import { FaBars, FaFacebookSquare, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { FaUser, FaPowerOff } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import axiosInstance from '../../api/axiosInstance'
import { useContext } from 'react'
import { routeGuardContext } from '../../ContextAPI/RouteGuard'


function Header() {
const navigate = useNavigate()
const[toggle, setToggle]=useState(false)
const[dropDown, setDropDown]=useState(false)
const[token, setToken]=useState("")
const[dp,setDp]=useState("")
const[userId,setUserId]=useState("")
const [role, setRole,authorisedUser,setAuthorizedUser] = useContext(routeGuardContext)



useEffect(()=>{
  const userToken = sessionStorage.getItem("token")
  const storedUser = sessionStorage.getItem("user")

  if (userToken && storedUser) {
    try {
      const user = JSON.parse(storedUser)
      setToken(userToken)
      setDp(user.profilePic || "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png")
      setUserId(user._id || "")
    } catch {
      setToken("")
      setDp("")
      setUserId("")
    }
  }
}, [])

const logOut = () => {
  sessionStorage.clear()
setAuthorisedUser(false)
setToggle(false)
setToken("")
setDp("")
setDropDown(false)
navigate('/')

}



  return (
    <>
      {/* header top part */}
      <div className='grid grid-cols-3 p-3'>

        {/* logo */}
        <div className="flex items-center">
          <img width={'50px'} height={'50px'} src="https://pngimg.com/uploads/book/book_PNG2107.png" alt="logo" />
          <h1 className="text-2xl font-bold ms-2 md:hidden">BOOKSTORE </h1>
        </div>

        {/* title */}
        <div className="md:flex justify-center items-center hidden">
          <h1 className="text-3xl font-bold">BOOK STORE</h1>
        </div>

        {/* login */}
        <div className='md:flex items-center justify-end hidden'>
          <FaInstagram />
          <FaXTwitter className='mx-1' />
          <FaFacebookSquare />

         {!token? <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'> <FaUser className='me-1' /> Login </Link>
             :
          <div className='relative'>
            {/* profile icon */}
            <button onClick={()=>setDropDown(!dropDown)}   className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
              <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} src={dp == ""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":dp.startsWith("http")?dp: `${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile" />
            </button>
            {/* dropdown menu */}

            {dropDown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
              {/* profile link */}
              <Link to={`/profile/${userId}`} onClick={()=>setDropDown(false)} className='flex items-center text-gray-600 text-sm px-3 py-2'> <FaGear className='me-1' /> Profile</Link>
              {/* logout btn */}
              <button onClick={logOut} className='flex items-center text-gray-600 text-sm px-3 py-2 w-full'>
                <FaPowerOff className='me-1' /> Logout
                </button>
            </div>}
          </div>
          }
        </div>
      </div>

      {/* navigatin part */}
      <nav className='bg-black w-full p-3 text-white md:flex justify-center items-center'>
      {/*menu & login*/}
      <div className='flex justify-between items-center text-2xl pb-2 md:pb-0 md:hidden'>
        <button onClick={()=>setToggle(!toggle)}><FaBars/></button>

                 {!token? <Link to={'/login'} className='border border-black rounded px-3 py-2 ms-3 flex items-center hover:bg-black hover:text-white'> <FaUser className='me-1' /> Login </Link>
             :
          <div className='relative'>
            {/* profile icon */}
            <button onClick={()=>setDropDown(!dropDown)}   className='shadow-sm rounded ms-5 p-1 hover:bg-gray-100'>
            <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} src={dp == "" ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png" : dp.startsWith("http") ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile" />
            </button>
            {/* dropdown menu */}

            {dropDown && <div className='absolute right-0 z-10 mt-2 w-40 bg-white shadow rounded ring-1 ring-black/5 p-2 focus:outline-hidden'>
              {/* profile link */}
              <Link to={userId ? `/profile/${userId}` : '/login'} onClick={()=>setDropDown(false)} className='flex items-center text-gray-600 text-sm px-3 py-2'> <FaGear className='me-1' /> Profile</Link>
              {/* logout btn */}
              <button onClick={handleLogout} className='flex items-center text-gray-600 text-sm px-3 py-2 w-full'>
                <FaPowerOff className='me-1' /> Logout
                </button>
            </div>}
          </div>}
      </div>


      <ul className={toggle?'flex flex-col':'md:flex hidden '}>
        <li><Link to={'/'} className='md:mx-4 mt-2 md:mt-0'>Home</Link></li>
        <li><Link to={'/books'} className='md:mx-4 mt-2 md:mt-0'>Books</Link></li>
        <li><Link to={'/contact'} className='md:mx-4 mt-2 md:mt-0'>Contact</Link></li>
      </ul>

      </nav>

    </>
  )
}

export default Header