import { Routes, Route } from "react-router"
import Homepage from '../pages/Homepage'
import Products from '../pages/Products'
import AboutUs from '../pages/AboutUs'
import DefaultTemplate from './DefaultTemplate'
import Details from '../pages/Details'
import NotFound from '../pages/NotFound'

export default function MainPage() {
    return (
        <div>
            <Routes>
                <Route element={<DefaultTemplate />} />
                <Route path="/" element={<Homepage />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<Details />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    )
}