import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PersonCard from './components/PersonCard'

function App() {
  const [sortAsc, setSortAsc] = useState(true)
  const data = [
    { id : 1, name: 'James', age: 25},
    { id : 2, name: 'John', age: 30},
    { id : 3, name: 'Robert', age: 22},
    { id : 4, name: 'Michael', age: 35},
    { id : 5, name: 'William', age: 31},
  ]

  return (
    <>
      <button onClick={() => setSortAsc(!sortAsc)}>
        Sort {sortAsc ? 'Descending' : 'Ascending'}
      </button>
      <h1>Person List</h1>
      {data
        .sort((a, b) => (sortAsc ? a.age - b.age : b.age - a.age))
        .map((person) => (
          <PersonCard key={person.id} person={person} />
        ))}
    </>
  )
}

export default App
