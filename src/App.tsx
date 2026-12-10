import logo1 from './assets/logo-1.png'
import logo2 from './assets/logo-2.png'

export default function App() {
    return (
        <div className="min-h-screen overflow-x-hidden flex items-start justify-center bg-linear-to-b from-[#0066ff] to-[#002b70]">
            <div className="relative w-11/12 max-w-3xl m-10 pt-8">
                <img
                    src={logo1}
                    alt="Geometry Dash"
                    className="w-full md:scale-125"
                />
                <img
                    src={logo2}
                    alt="Level Tracker"
                    className="w-[65%] ml-auto mr-0 md:mr-[-30%] mt-[-2%] -rotate-6"
                />
            </div>
        </div>
    )
}