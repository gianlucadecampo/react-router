import { Outlet } from "react-router"
import Header from './Header'

export default function DefaultTemplate() {
    return (
        <div>
            <Header />
            <Outlet />
        </div>
    )
}