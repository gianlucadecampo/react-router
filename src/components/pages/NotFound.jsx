import { FaceSlightlyFrowning } from "lucide-react"

export default function NotFound() {
    return (
        <div className="flex flex-col text-center items-center text-cyan-600">
            <h1 className="text-4xl font-bold m-3">PAGE NOT FOUND</h1>
            <hr className="mx-6 text-blue-500 border-solid border-t-2 mt-2" />
            <h2 className="text-2xl font-semibold m-3">ERROR 404 - NOT FOUND</h2>
            <FaceSlightlyFrowning size={28} className="w-30 h-30" />
        </div>
    )
}