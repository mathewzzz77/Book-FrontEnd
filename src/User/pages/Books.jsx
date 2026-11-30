import React, { useContext, useEffect, useState } from 'react'
import { FaBars } from 'react-icons/fa'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import { booksPageAPI } from '../../services/allApi'
import { searchContext } from '../../ContextAPI/ContextShare'


function Books() {
   
    const [token, setToken] = useState("")
    const [allBooks, setAllBooks] = useState([])
    const [toggle,setToggle] = useState(false)
    const [categoryList, setCategoryList] = useState([])
    const [dummyAllBooks, setDummyAllBooks] = useState([])
    const { searchKey, setSearchKey } = useContext(searchContext)

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      getBooks()
    }
  }, [])

  const getBooks = async () => {
    const result = await booksPageAPI()
    console.log(result)
    if (result.status == 200) {
      setAllBooks(result.data)
      setDummyAllBooks(result.data)
      const tempCategoryList = result.data.map(item => item.category)
      setCategoryList([...new Set(tempCategoryList)])
    }
  }

  const filterCategory = (category) => {
    if (category === "all") {
      setAllBooks(dummyAllBooks)
    }else {
      setAllBooks(dummyAllBooks.filter(item => item.category === category))
    }
  }

  const filteredBooks = allBooks.filter(book =>
    book.title?.toLowerCase().includes(searchKey.trim().toLowerCase())
  )


  return (
    <>
      <Header />
{token ? (
      <div>
      <div className="flex flex-col justify-center items-center my-5">
        <h1 className="text-3xl font-bold my-5">All books</h1>
        <div className="flex my-5">
          <input
            type="text"
            value={searchKey}
            onChange={(event) => setSearchKey(event.target.value)}
            className='p-2 border border-gray-200 w-100'
            placeholder='Search by book title'
          />
        </div>
      </div>

      {/* grid -iter & book card */}
      <div className="md:grid grid-cols-4 p-5 md:px-40 mb-10">

        {/* filter */}
        <div className="col-span-1">
          <div className="flex justify-between">
            <h1 className='text-2xl font-bold'>Filter</h1>
            <button onClick={() => setToggle(!toggle)} className='font-bold text-2xl md:hidden'><FaBars /></button>
          </div>

          {/* filter category */}
          <div className={toggle ? "block" : "hidden md:block"}>
            <div className="mt-3">
              <input onClick={() => filterCategory("all")} type="radio" name='filter' id='no-filter' />
              <label htmlFor="no-filter" className='ms-3'>All</label>
            </div>

            {/* duplicate filter category */}
            {categoryList.map(category => (
            <div key={category} className="mt-3">
              <input onClick={() => filterCategory(category)} type="radio" name='filter' id={category} />
              <label htmlFor={category} className='ms-3'>{category}</label>
            </div>
))}
          </div>

        </div>

        {/* book card */}
        <div className="col-span-3">
          <div className="md:grid grid-cols-4 w-full mt-5 md:mt-0">

            {/* duplicate according to books */}

              { filteredBooks.length>0? filteredBooks.map((book) => (
                <div className="shadow rounded p-3 m-4 md:my-0" key={book._id}>
                  <img width={'100%'} height={'300px'} src={book.imageURL} alt="book" />
                  <div className="flex flex-col justify-center items-center mt-4">
                    <h2 className="text-blue-700 font-bold text-xl">{book.author}</h2>
                    <h3 className='text-lg'>{book.title}</h3>
                    <Link to={`/books/${book._id}`} className="bg-blue-800 p-2 text-white mt-2">view Book</Link>
                  </div>
                </div>
              )): <p className="text-center">No books available</p> }
            </div>
          </div>
      </div>
      </div>
      ) : (
        <div className="w-full h-screen flex justify-center items-center flex-col">
          <img className='w-50' src="https://cdn.pixabay.com/animation/2023/06/13/15/12/15-12-30-710_512.gif" alt="login icon" />
          <p className="text-lg font-bold my-15">Please <Link to={'/login'} className='text-blue-600 underline'>Login</Link> To Explore More ...</p>
        </div>
      )}
    </>
  )
}

export default Books
