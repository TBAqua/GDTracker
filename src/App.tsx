import logo1 from './assets/logo-1.png'
import logo2 from './assets/logo-2.png'
import LevelCard from "./LevelCard.tsx";
import type {Level} from "./types.ts";

export default function App() {
    const level: Level = {
        name: 'Chromatic',
        difficulty: 'Extreme Demon',
        progress: [
            { start: 57, end: 78 },
            { start: 92, end: 100 },
            { start: 86, end: 99.48 },
        ],
        completed: false,
    }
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
                <LevelCard level={level}/>
            </div>
        </div>
    )
}