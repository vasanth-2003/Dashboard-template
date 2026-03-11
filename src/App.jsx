import {RouterProvider} from "react-router-dom"
import './App.css'
import routing from "./components/router/Routing"
import { useEffect } from "react"
import { useSelector } from "react-redux"



const App = () => {
  
  const isDark = useSelector((state) => state.theme.isDark)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  return (
    <>
    <RouterProvider router={routing}/>
    </>
  )
}

export default App
