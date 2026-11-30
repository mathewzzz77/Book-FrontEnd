import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import { ToastContainer, toast } from 'react-toastify'
import { addBookAPI, generateBookAPI } from '../../services/allApi'
import useDebounce from '../../Hooks/useDebounce'
import { useEffect } from 'react'



function UploadBookStatus() {
  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    pages: "",
    imageURL: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    isbn: "",
    language: "",
    category: "",
    uploadImages: []
  })

  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const debounceTitle = useDebounce(bookDetails.title, 500)

  useEffect(() => {
    if (debounceTitle) {
      console.log("gemini api call");
      generateBookAbstract()
    }
    },[debounceTitle])

    //generate book abstract

    const generateBookAbstract = async () => {
      const result = await generateBookAPI(debounceTitle)
      console.log(result);
      if (result.status === 200) {
        setBookDetails(current => ({ ...current, abstract: result.data.content }))
      } else {
        toast.error("Unable to generate book abstract")
      }
    }
  


  //image upload
  const handleImageUpload = (e) => {
    const imgFile = e.target.files[0]
    if (!imgFile) return
    if (bookDetails.uploadImages.length >= 3) {
      toast.info("you can upload up to 3 images")
      return
    }

    const url = URL.createObjectURL(imgFile)
    setBookDetails(current => ({
      ...current,
      uploadImages: [...current.uploadImages, imgFile]
    }))
    setPreview(url)
    setPreviewList(current => [...current, url])

  }

  //reset form
  const handleReset = () => {
    previewList.forEach(url => URL.revokeObjectURL(url))
    setBookDetails({ title: "", author: "", pages: "", imageURL: "", price: "", discountPrice: "", abstract: "", publisher: "", isbn: "", language: "", category: "", uploadImages: [] })
    setPreview("")
    setPreviewList([])
  }

  //addbook
  const handleAddBook = async () => {
    const { title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages } = bookDetails
    if (!title || !author || !pages || !imageURL || !price || !discountPrice || !abstract || !publisher || !isbn || !language || !category || uploadImages.length === 0) {
      toast.info("please fill missing fields")
    } else {

      //api call

      const reqBody = new FormData()
      for (let key in bookDetails) {
        if (key != "uploadImages") {
          reqBody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImages.forEach(imgFile => {
            reqBody.append("uploadImages", imgFile)

          })
        }
      }
      const result = await addBookAPI(reqBody)
      if (result.status === 200) {
        toast.success("Book uploaded successfully")
        handleReset()
      } else {
        toast.error("Unable to upload book")
      }
    }
  }




  return (
    <>
      <div className="p-10 my-20 mx-5 bg-gray-200">
        <h1 className='text-center text-3xl font-medium '>Upload Book Details</h1>
        <div className='md:grid grid-cols-2 mt-10 w-full'>

          <div className="px-3">

            <div className="mb-3">
              <input value={bookDetails.title} onChange={e => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Book Title' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.author} onChange={e => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.pages} onChange={e => setBookDetails({ ...bookDetails, pages: e.target.value })} type="text" placeholder='Total Pages' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.imageURL} onChange={e => setBookDetails({ ...bookDetails, imageURL: e.target.value })} type="text" placeholder='Total Pages Image URL' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.price} onChange={e => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='OriginalPrice' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.discountPrice} onChange={e => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} type="text" placeholder='DiscountPrice' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <textarea value={bookDetails.abstract} onChange={e => setBookDetails({ ...bookDetails, abstract: e.target.value })} type="text" placeholder='Abstract' rows={'5'} className='w-full p-2 rounded bg-white' />
            </div>

          </div>

          <div className="px-3">

            <div className="mb-3">
              <input value={bookDetails.publisher} onChange={e => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.isbn} onChange={e => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <input value={bookDetails.language} onChange={e => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className='w-full p-2 rounded bg-white' />
            </div>

            <div className="mb-3">
              <textarea value={bookDetails.category} onChange={e => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' rows={'5'} className='w-full p-2 rounded bg-white' />
            </div>

            {/* upload book image */}

            <div className="mb-3 flex justify-center items-center mt-10">
              <label htmlFor="bookImages" className='cursor-pointer'>
                <input onChange={e => handleImageUpload(e)} type="file" id='bookImages' hidden />
                <img width={'200px'} height={'200px'} src={preview ? preview : "http://www.pngall.com/wp-content/uploads/2/Upload-Transparent.png"} alt="book file not found" />
              </label>
            </div>

            {/* display uploaded images */}
            {
              preview &&
              <div className="flex justify-center items-center ">
                {
                  previewList?.map((imageURL, index) => (
                    <img key={`${imageURL}-${index} `} width={'70px'} height={'70px'}
                      className='mx-2' src={imageURL} alt="book Image not found" />
                  ))

                }
                {

                  previewList.length < 3 &&
                  <label htmlFor="bookUpload">
                    <input onChange={e => handleImageUpload(e)} type="file" id='bookUpload'
                      hidden />
                    <FaPlus className='text-3x1 ms-2' />
                  </label>

                }

              </div>
            }

          </div>
        </div>
        {/* reset & add button */}
        <div className="flex md:justify-end justify-center w-full p-3 mt-8">
          <button type="button" onClick={handleReset} className="bg-gray-600 text-white py-2 px-3 rounded hover:text-gray-600 hover:bg-white">RESET</button>
          <button type="button" onClick={handleAddBook} className="bg-blue-600 text-white py-2 px-3 rounded ms-5 hover:text-blue-600 hover:bg-white">ADD BOOK DETAILS</button>
        </div>
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </div>

    </>
  )
}

export default UploadBookStatus
