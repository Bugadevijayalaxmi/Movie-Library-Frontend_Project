import { useState } from 'react'

import './Navbar.css'
import MovieList from './components/MovieList'
import Navbar from './Navbar'
import WatchListPage from './components/WatchlistPage'
import SearchPage from './components/SearchPage'


function App() {
  
  return (
    <>   
      <Navbar/>
      <SearchPage/>
      <WatchListPage/>
      <MovieList/>
      
    </>
  )
}

export default App



