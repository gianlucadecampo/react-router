import { BrowserRouter } from "react-router"
import Header from './components/layout/Header'
import MainPage from './components/layout/MainPage'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <MainPage />
      </BrowserRouter>
    </>
  )
}

export default App
