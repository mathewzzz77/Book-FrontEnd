import apiService from "../api/apiService";

//registerAPI: called by auth component whhennn register button is clicked

export const registerAPI = async (userData) => {
    return await apiService("POST", "/register", userData)
}
//loginAPI: called by auth component whhennn login button is clicked
export const loginAPI = async (userData) => {
    return await apiService("POST", "/login", userData)
}

//googleLoginAPI: called by auth component whhennn google login button is clicked

export const googleLoginAPI = async (userData) => {
    return await apiService("POST", "/google-login", userData)
}

//updateUserAPI: called by profile component whhennn update button is clicked
export const updateUserAPI = async (userId, userData) => {
    return await apiService("PUT", `/edit-user/${userId}`, userData)
}

//addBookAPI: called by add book component whhennn add book button is clicked

export const addBookAPI = async(bookDetails) => {
    return await apiService("POST", "/books", bookDetails)
}

//HomeBooksAPI: called by home component whhennn home page is loaded
export const homeBooksAPI = async() => {
    return await apiService("GET", "/home-books")
}

//booksPageAPI: called by books component whhennn books page is loaded
export const booksPageAPI = async() => {
    return await apiService("GET", `/all-books`,{})
}

//getUserBooksAPI: called by user books component whhennn user books page is loaded
export const getUserBooksAPI = async() => {
    return await apiService("GET", `/user-books`,{})
}

//getUserPurchasedBooksAPI: called by user purchased books component whhennn user purchased books page is loaded
export const getUserPurchaseBooksAPI = async() => {
    return await apiService("GET", `/bought-books`,{})
}

//removeBookAPI: called by user books component whhennn user clicks on remove book button
export const removeBookAPI = async(bookId) => {
    return await apiService("DELETE", `/remove-book/${bookId}`,{})
}
//viewBookAPI : called by View component when page open
export const viewBookAPI = async (id)=>{
return await apiService("GET",`/books/${id}` ,{})

}

// updateAdminAPI= called by admin settings component when update button clicked

export const updateAdminAPI=async(adminId, adminData)=>{
return await apiService("PUT",`/profile/${adminId}`,adminData)
}

//getAllBooks-api

export const getAllBooksAPI=async()=>{
    return await apiService("GET",`/books-list`,{})
}

//getAllUsers
export const getAllUsersAPI=async()=>{
    return await apiService("GET",`/users-list`,{})
}

//updateStatusAPI
export const updateStatusAPI=async(id)=>{
    return await apiService("PUT",`/status/${id}`,{})
}

//buyBookAPI-called by view component when buy button clicked

export const buyBookAPI=async(id)=>{
    return await apiService("POST",`/books/${id}/buy`,{})
}

//generateBookAPI-called by upload book component when title is entered                 
export const generateBookAPI=async(title)=>{
    return await apiService("POST",`/books-ai`,{title })
}

