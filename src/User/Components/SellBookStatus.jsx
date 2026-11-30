import { useEffect, useState } from 'react'
import { getUserBooksAPI, removeBookAPI } from '../../services/allApi'

function SellBookStatus() {
  const [uploadBooks, setUploadBooks] = useState([])



  const removeBook = async (id) => {
    const result = await removeBookAPI(id)
    if (result.status === 200) {
      setUploadBooks(books => books.filter(book => book._id !== id))
    }
  }

  useEffect(() => {
    let active = true
    getUserBooksAPI().then(result => {
      if (active && result.status === 200) {
        setUploadBooks(result.data)
      }
    })

    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate uploaded books */}
        {
          uploadBooks.length > 0 ? uploadBooks.map(book => (
        <div className="p-5 rounded mt-4 bg-gray-100" key={book._id}>
          <div className="md:grid items-center grid-cols-[3fr_1fr]">
            <div className='px-4'>
              <h1 className="text-2xl">{book.title}</h1>
              <h2 className="text-xl">{book.author}</h2>
              <h3 className="text-lg text-blue-500">${book.discountPrice}</h3>
              <p className="text-justify mt-5 "><span className='font-semibold'>Abstract</span>:{book.abstract}</p>
             

              {/* status images */}
              <div className="flex mt-3">
                {book.status === 'pending' && (
                  <img width={'120px'} height={'120px'} src="https://png.pngtree.com/png-clipart/20230918/original/pngtree-pending-review-stamp-check-picture-image_13053786.png" alt="pending" />
                )}
                {book.status === 'approved' && (
                  <img width={'120px'} height={'120px'} src="https://static.vecteezy.com/system/resources/previews/024/382/871/non_2x approved-sign-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="approved" />
                )}
                {book.status === 'sold' && (
                  <img width={'120px'} height={'120px'} src="https://www.pngmart.com/files/7/Sold-PNG-Transparent.png" alt="sold" />
                )}
                
              </div>
            </div>

            <div className='px-4 mt-4 md:mt-0'>
              <img src={book.imageURL} className='w-full' alt={book.title} />
              <div className="mt-4 flex justify-end">
                <button onClick={() => removeBook(book._id)} className='bg-red-600 text-white p-2 rounded'>Delete</button>
              </div>
            </div>
          </div>
        </div>
          )) : <p className="text-center">No uploaded books</p>
        }
      </div>

    </>
  )
}

export default SellBookStatus
