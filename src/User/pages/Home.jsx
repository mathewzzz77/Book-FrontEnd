import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/Header'
import { RiSearchAi3Line } from "react-icons/ri";
import { Link, useNavigate } from 'react-router-dom';
import { homeBooksAPI } from '../../services/allApi';
import { searchContext } from '../../ContextAPI/ContextShare';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function Home() {

  const [homeBooks, setHomeBooks] = useState([])
  const {searchKey, setSearchKey} = useContext(searchContext)
  const navigate = useNavigate()



  const getHomeBooks = async () => {

   const result = await homeBooksAPI()
  //  console.log(result)

  if (result.status == 200) {
    setHomeBooks(result.data)

  }
  }

  useEffect(() => {
    getHomeBooks()
  }, [])

  const handleSearch = () => {
    if (!searchKey.trim()) {
      toast.warning("Please enter the title of the book to search")
    }else if (!sessionStorage.getItem("token")) {
      toast.info("Please login to search for books")
      setTimeout(() => {
        navigate("/login")
      }, 2000)
    }else{
      navigate('/books')
    }
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter') handleSearch()
  }

  return (
    <>
    <Header/>
    {/* hero section */}

    <div  style={{height:'500px'}} className="flex flex-col justify-center items-center bg-[url(/landing.png)] bg-cover bg-center text-white" >
    <div style={{height:'500px',backgroundColor:'rgba(0,0,0,0.3)'}} className='w-full flex flex-col justify-center items-center'>
      <h1 className='text-6xl font-bold'>Wonderful Gifts</h1>
      <p>Gift your family and friends a book</p>

      <div className="mt-9 flex items-center">
        <input
          type="text"
          value={searchKey}
          onChange={(event) => setSearchKey(event.target.value)}
          onKeyDown={handleSearchKeyDown}
          placeholder='Search a book..'
          className='bg-white p-2 rounded-3xl w-100 text-black'
        />
        <button type="button" onClick={handleSearch} aria-label="Search books">
          <RiSearchAi3Line className='text-grey-500 cursor-pointer' style={{marginLeft:'40px'}} />
        </button>
      </div>

    </div>
    </div>

    {/* new arrivals */}
      <section className="md:px-40 my-5 p-5 flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold">NEW ARRIVALS</h1>
        <h1 className="text-4xl my-5">Explore Our Latest Collections</h1>
        <div className="md:grid grid-cols-4 w-full my-10">

   {/* duplicate according to books */}

{homeBooks . length>0?homeBooks .map(books=>(<div key={books._id} className="shadow rounded p-3 m-4 md : my-0"> 
<img width={'100%'} height={'300px' } src={books.imageURL} alt="book" />
<div className="flex flex-col justify-center items-center mt-4">
<h2 className="text-blue-700 font-bold text-xl">{books.author}</h2>
<h3 className="text-1g">{books.title}</h3>
<p className="font-bold text-red-500">{books.discountPrice}</p>
</div>
</div> )) :<p>Loading ....</p>}


        </div>
        <div className="text-center my-10">
          <Link to={'/books'} className='bg-black p-3 text-white font-black'>Explore More...</Link>
        </div>
      </section>
    
      {/* authors */}
      <section className='md:grid grid-cols-2 items-center gap-10 p-5 md:px-40'>
        <div className='text-center'>
          <h2 className='text-xl font-bold'>FEATURED AUTHORS</h2>
          <h3 className='text-xl'>Captives with every word</h3>
          <p className='my-5 text-justify'>Welcome to the Author Spotlight section of our bookstore website! This feature is designed to celebrate writers, showcase their creative journeys, and help readers discover the minds behind their favorite books.</p>
          <p className='text-justify'>Our Author Features include:</p>

          <p className='text-justify my-3'><span className='font-black'>✨ Author Profiles :</span>Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations.</p>

          <p className='text-justify my-3'><span className='font-black'>📖 Published Works :</span>Explore a curated list of books written by the author with quick access to book details, reviews, and purchase options.</p>
          <p className='text-justify my-3'><span className='font-black'>🎤 Interviews & Insights :</span>Exclusive interviews, behind-the-scenes stories, and writing tips that offer a deeper look into the author’s creative world.</p>
        </div>
        <div className='p-5 flex items-center justify-center'>
          <img src="https://images.squarespace-cdn.com/content/v1/64bfd6aa127fba0754a78d65/1690617601186-7MS4W32UWBXKFKZTCQ14/authorphotos5-1024x683.jpg" alt="author" />
        </div>
      </section>

      {/* testimonials */}
      <section className="md:px-40 my-5 p-5 felx flex-col justify-center items-center">
        <h1 className='text-xl text-center font-bold'>Testimonial</h1>
        <h1 className="text-xl text-center my-2">See what others are saying</h1>
        <div className="my-5 flex flex-col justify-center items-center">
          <img  width={'200px'} height={'200px' } style={{borderRadius:'50%'}}   src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" alt="" />
          <h3 className='my-3'>Luther King</h3>
          <p className="text-justify">This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
        </div>
      </section>
<ToastContainer position="top-right"  autoClose={3000}  theme="colored"/>
      
      
    </>
  )
}


export default Home