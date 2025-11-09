import React, { type ChangeEvent } from 'react'
import { useAppDispatch } from '../../hooks/redux'
import { useState, type FormEvent } from 'react'
import { addBook } from '../../store/reducers/booksSlice'
import BooksData from '../../data/books.json'
import { uuid } from 'uuidv4'

interface IBook {
  title: string
  author: string
  year: number
}

const createBookWithID = ({ title, author, year }: IBook) => {
  return {
    title,
    author,
    year,
    id: uuid(),
  }
}

const BookForm: React.FC = () => {
  const [title, setTitle] = useState<string>('')
  const [author, setAuthor] = useState<string>('')
  const [year, setYear] = useState<number>()

  const dispatch = useAppDispatch()

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault()
    if (title && author && year) {
      dispatch(addBook(createBookWithID({ title, author, year })))
      setTitle('')
      setAuthor('')
      setYear(0)
    }
  }

  const handleAddRandomBook = (): void => {
    const randomIndex = Math.floor(Math.random() * BooksData.length)
    const randomBook = BooksData[randomIndex]
    dispatch(addBook(createBookWithID({ ...randomBook })))
  }

  return (
    <div className="app-block book-form">
      <h2>Add a new book</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title"> Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setTitle(e.target.value)
            }
          />
        </div>
        <div>
          <label htmlFor="author"> Author: </label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setAuthor(e.target.value)
            }
          />
        </div>
        <button type="submit">Add book</button>
        <button type="button" onClick={handleAddRandomBook}>
          Add random book
        </button>
      </form>
    </div>
  )
}

export default BookForm
