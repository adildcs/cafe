import { Routes, Route, useLocation } from "react-router-dom"
import { useEffect } from "react"
import Navbar from "@/components/Navbar"
import Overview from "@/pages/Overview"
import Gallery from "@/pages/Gallery"
import Menu from "@/pages/Menu"
import Contact from "@/pages/Contact"
import Book from "@/pages/Book"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book" element={<Book />} />
      </Routes>
    </>
  )
}
