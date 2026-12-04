import { Routes, Route } from "react-router"
import Homepage from '../pages/Homepage'
import Products from '../pages/Products'
import AboutUs from '../pages/AboutUs'
import DefaultTemplate from './DefaultTemplate'

export default function MainPage() {
    return (
        <div>
            <Routes>
                <Route element={<DefaultTemplate />} />
                <Route path="/home" element={<Homepage />} />
                <Route path="/products" element={<Products />} />
                <Route path="/about" element={<AboutUs />} />
            </Routes>
        </div>
    )
}