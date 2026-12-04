import placeLogo from '../../assets/beautyProd.jpg'

export default function Header() {
    return (
        <div className='flex justify-evenly items-center gap-15 bg-sky-400 p-3 mb-4'>
            <h1 className='font-mono font-extrabold text-sky-950 text-2xl underline'>Welcome to our beauty products e-commerce</h1>
            <img src={placeLogo} alt="logo..." className='w-1/4 h-1/4 rounded-full' />
        </div>
    )
}