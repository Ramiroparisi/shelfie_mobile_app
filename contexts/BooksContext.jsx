import { createContext, useEffect, useState } from "react";
import {databases} from '../lib/appwrite.js'
import {ID, Permission, Query, Role} from 'react-native-appwrite'
import {useUser} from '../hooks/useUser.js'

const DATABASE_ID = "6b17189a00295ec6a90e"
const COLLECTION_ID = "6b1718ba0019ec30a5fd"

export const BooksContext = createContext()

export function BooksProvider ({ children}) {
  const [books, setBooks] = useState([])
  const { user } = useUser()

  async function fetchBooks(){
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID,
        [
          Query.equal('userId', user.$id)
        ]
      )
      setBooks(response.documents)
      console.log(response.documents)
    }catch (error){
      console.error(error.message)
    }
  } //Me traigo todos los libros del usuario logueado, esa es la regla de negocio. No puedo ver libros ajenos.

  async function fetchBooksById(id){
    try {

    }catch (error){
      console.error(error.message)
    }
  }

  async function createBook(data) {
    try {
      await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        {...data, userId: user.$id},
        [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ]
      )
    } catch (error) {
      console.log(error.message)
    }
  }

  async function deleteBook(id){
    try {

    }catch (error){
      console.error(error.message)
    }
  }

  useEffect(() => {
    if (user) {
      fetchBooks()
    }else{
      setBooks([])
    }
  }, [user])

  return(
    <BooksContext.Provider
      value = {{books, fetchBooks, fetchBooksById, createBook, deleteBook}}
    >
      {children}
    </BooksContext.Provider>
  )
}