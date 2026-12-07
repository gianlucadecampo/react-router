import placeLogo from '../../assets/beautyProd.jpg'
import { NavLink } from 'react-router'

export default function Header() {
    return (
        <div className='flex justify-evenly items-center gap-15 bg-sky-400 p-3 mb-4'>
            <h1 className='font-extrabold text-sky-950 text-2xl underline'>Welcome to our beauty products e-commerce</h1>
            <ul className='flex-col'>
                <li className='font-semibold'>
                    <NavLink to="/" className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "text-blue-950 font-bold underline" : ""
                    }>HomePage</NavLink>
                </li>
                <li className='font-semibold'>
                    <NavLink to="/products" className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "text-blue-950 font-bold underline" : ""
                    }>Products</NavLink>
                </li>
                <li className='font-semibold'>
                    <NavLink to="/about" className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "text-blue-950 font-bold underline" : ""
                    }>AboutUs</NavLink>
                </li>
            </ul>
            <img src={placeLogo} alt="logo..." className='w-1/4 h-1/4 rounded-full' />
        </div >
    )
}