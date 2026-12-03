import Homepage from "./components/Homepage"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

function App() {
  const students = [
    { name: "Silviu", age: 25, isStudent: true },
    { name: "Dani", age: 25, isStudent: true },
    { name: "Dixon", age: 25, isStudent: true },
    { name: "Daniel", age: 25, isStudent: false },
  ]
  return (
    <>
      <Navbar />
      <Homepage students={students} />
      <Footer />
    </>
  )
}

export default App
