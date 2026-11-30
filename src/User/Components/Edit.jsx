import React from 'react'
import { FaPen } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { useEffect, useState } from 'react'
import axiosInstance from '../../api/axiosInstance'
import { ToastContainer, toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { updateUserAPI } from '../../services/allApi'


function Edit() {
  const navigate = useNavigate()
  const [offCanvas, setOffCanvas] = useState(false)

  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    bio: "",
    profilePic: "",
    role: "",
    id: ""
  })

  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgFileType, setImgFileType] = useState(true)
  const [pswdType, setPswdType]= useState(true)

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({ ...userDetails, username: user.username || "", bio: user.bio || "", role: user.role || "", id: user._id || "" })
      setExistingPicture(user.profilePic || "")
    }
  }, [])

  //file upload 
  const handleImageUpload = (e) => {

    //  console.log(e.target.files[0])
    const imgFile = e.target.files[0]
    if (imgFile && imgFile.type.startsWith("image/")) {
      setUserDetails({ ...userDetails, profilePic: e.target.files[0] })
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgFileType(true)
    } else {
      setImgFileType(false)
    }
  }

  //password match

  const checkPswdMatch=(data)=>{
    setUserDetails({...userDetails,cPassword:data})
    userDetails.password==data?setPswdType(true):setPswdType(false)
  }
  console.log(preview);
  console.log(userDetails);

  //handleResetForm

  const handleResetForm=()=>{
    const user= JSON.parse( sessionStorage.getItem("user"))
    setUserDetails({ ... userDetails, username : user.username, bio: user.bio, role : user.role, id: user._id, password:"",
    cPassword:"",profilePic:""})
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgFileType(true)
    setPswdType(true)
  }

  //updateprofile
  const handleUpdateProfile=async()=>{
    const{ username, password, cPassword,profilePic, bio, role,id}=userDetails

if(!username || !password || !cPassword || !bio){
toast.info("please complete missing fields")
}else if(pswdType) {
const reqBody=new FormData()
for(let key in userDetails){
if(key != "profilePic"){
reqBody . append(key, userDetails [key])
}else{
preview?reqBody.append("profilePic", profilePic) : reqBody. append("profilePic", existingPicture)
}
}
//api call
const result =await updateUserAPI(id, reqBody)
console. log(result);
if(result.status == 200){
toast. success("profile updated")
setTimeout(()=>{
sessionStorage.clear()
navigate('/login')
},2500)
}
    
  }
}

  return (
    <div>
      {/* button */}
      <button onClick={() => setOffCanvas(true)} className="bg-black text-white p-2 flex items-center rounded border hover:bg-white hover:text-black">
        <FaPen className="me-2" /> Edit
      </button>
      {/* offcanvas */}
      {offCanvas && <div>
        <div className="fixed inset-0 bg-gray-500/75 w-full h-full"></div>
        <div className="bg-white h-full w-90 z-50 fixed top-0 left-0 overflow-y-auto">
          {/* head */}
          <div className="bg-black text-white px-3 py-4 flex justify-between text-2xl">
            <h1>Update User Profile</h1>
            <button type="button" onClick={() => setOffCanvas(false)} aria-label="Close edit panel">
              <FaXmark />
            </button>
          </div>
          {/* body */}
          <div className="flex justify-center items-center flex-col my-5">
            {/* edit picture  */}
            <label htmlFor="userProfile">
              <input onChange={e => handleImageUpload(e)} type="file" id='userProfile' hidden />
              {
                existingPicture == "" ?
                  <img style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                    className='border border-gray-300 z-52' src={preview ? preview : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png"} alt="user" />
                  :
                  existingPicture.startsWith("https://1h3.googleusercontent.com/") ?
                    <img style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                      className='border border-gray-300 z-52' src={preview ? preview : existingPicture}
                      alt="user" />
                    :
                    <img style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                      className='border border-gray-300 z-52' src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="user" />



              }


              <button className="bg-black text-white px-3 py-2 rounded z-53 fixed" style=
                {{ marginLeft: '50px', marginTop: '-15px' }}> <FaPen /> </button>
            </label>

            {
              !imgFileType && <div className="mt-5 text-yellow-500 text-sm">*Only accept image file</div>
            }            {/* username */}
            <div className="mt-10 mb-3 w-full px-5">
              <input value={userDetails.username} onChange={e=>setUserDetails({...userDetails,username:e.target.value}) } type="text" placeholder='Username' className='w-full border border-gray-300 rounded
p-2' />
            </div>
            {/* new password */}
            <div className=" mb-3 w-full px-5">
              <input value={userDetails.password} onChange={e=>setUserDetails({...userDetails,password:e.target.value})} type="password" placeholder='New Password' className='w-full border border-gray-300
rounded p-2' />
            </div>

            {/* confirm password */}
            <div className=" mb-3 w-full px-5">
              <input value={userDetails.cPassword} onChange={e=>checkPswdMatch(e.target.value)} type="password" placeholder='Confirm Password' className='w-full border
border-gray-300 rounded p-2' />
            </div>
            {
              !pswdType && <div className="mb-3 text-yellow-500 text-sm">*Password and confirm passowrd must be same</div>
            }
            {/* bio */}
            <div className=" mb-3 w-full px-5">
              <input value={userDetails.bio} onChange={e=>setUserDetails({...userDetails,bio:e.target.value})} type="text" placeholder='Bio' className='w-full border border-gray-300 rounded
p-2' />
            </div>

            {/*reset & update button */}
            <div className="flex justify-end w-full px-5 mt-5">
              <button onClick={handleResetForm} className="bg-yellow-400 text-black py-2 px-3 rounded">RESET</button>
              <button onClick={handleUpdateProfile} className="bg-green-700 text-white py-2 px-3 rounded ms-5">UPDATE</button>
            </div>
          </div>
        </div>
      </div>}
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </div>
  )
}

export default Edit