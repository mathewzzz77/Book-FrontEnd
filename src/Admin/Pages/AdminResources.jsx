import { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import AdminSidebar from '../Components/AdminSidebar'
import { getAllBooksAPI, getAllUsersAPI, updateStatusAPI } from '../../services/allApi'
import axiosInstance from '../../api/axiosInstance'

function AdminResources() {
  const [currentTab, setCurrentTab] = useState(1)
  const [allBooks,setAllBooks] = useState([])
  const [allUsers,setAllUsers] = useState([])

  const getAllBooks=async()=>{
    const result=await getAllBooksAPI()
    if(result.status===200){
      setAllBooks(result.data)
    }
  }
  useEffect(() => {
    let active = true
    const request = currentTab === 2 ? getAllUsersAPI() : getAllBooksAPI()
    request.then(result => {
      if (!active || result.status !== 200) return
      if (currentTab === 2) {
        setAllUsers(result.data)
      } else {
        setAllBooks(result.data)
      }
    })

    return () => {
      active = false
    }
  }, [currentTab])

  const updateBooks=async(id)=>{
    const result=await updateStatusAPI(id)
    if(result.status==200){
      getAllBooks()

    }

  }
  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center mb-10'>All Resources</h1>
          {/* tabs */}
          <div className="flex justify-center items-center my-8 font-medium text-1g">
            <p onClick={() => setCurrentTab(1)} className={currentTab == 1 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Books</p>
            <p onClick={() => setCurrentTab(2)} className={currentTab == 2 ? 'p-4 border-gray-200 border-1 border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Users</p>
          </div>
          {/* tab contents */}
          {currentTab == 1 &&
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full my-5">

              {/* duplicate according to book  */}

              {allBooks.length>0?allBooks.map(book=>(<div key={book._id} className="shadow rounded p-3 m-4 md:my-0">
                <img width={'100%'} height={'300px'} src={book.imageURL} alt="book" />
                <div className="flex flex-col justify-center items-center mt-4">
                  <h2 className="text-blue-700 font-bold text-xl">{book.author}</h2>
                  <h3 className="text-1g">{book.title}</h3>
                  <p className="font-bold text-red-500">{book.discountPrice}</p>
                  {/* approve btn/ check mark icon */}

                    {book.status!="approved"?<button onClick={()=>updateBooks(book._id)} className='bg-green-600 text-white p-2 mt-2 w-full'>APPROVE</button>

                  :<img width={'50%'} className='mt-2' src="https://static.vecteezy.com/system/resources/previews/016/774/415/large_2x/green-check-mark-icon-on-transparent-background-free-png.png" alt="check mark icon" />}

                </div>
                </div>)):<p>No books added yet</p>}

            </div>
          }

          {currentTab == 2 &&
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full my-5">

              {/* duplicate according to users */}

              {allUsers.length>0?allUsers.map(user=>(<div key={user._id} className="rounded bg-gray-200 p-2 m-2">
                <p className="text-red-500 font-bold text-md">ID :{user._id} </p>
                <div className="flex mt-3 items-center">
                  <img width={'80px'} height={'80px'} style={{ borderRadius: '50%' }} src={!user.profilePic ? "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png" : user.profilePic.startsWith("http") ? user.profilePic : `${axiosInstance.defaults.baseURL}/uploads/${user.profilePic}`} alt="user" />
<div className="flex flex-col ml-3 w-full">
<h4 className="text-blue-400 font-bold text-md">{user.username}</h4>
<p className="text-xs">{user.email}</p>
</div>
</div>
      </div>      )):<p>Currently no users registered</p>}

            </div>
          }
        </div>
      </div >

    </>
  )
}

export default AdminResources
