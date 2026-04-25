
import './App.css'
import AboutProduct from './components/AboutProduct/AboutProduct'
import BooksSection from './components/BooksSection/BooksSection'
import Features from './components/Features/Features'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import Languages from './components/Languages/Languages'

import Navbar from './components/Navbar/Navbar'
import Results from './components/Results/Results'


function App() {
 

  return (
    <>
   <Navbar/>
  <Header/>
  <Languages/>
  <AboutProduct/>
  <Features/>
  <BooksSection/>
  <Results/>
  <Footer/>
    </>
  )
}

export default App
