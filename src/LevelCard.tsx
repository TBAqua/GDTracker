import type {Level, Run} from "./types.ts";

export default function LevelCard({ level }: { level: Level }) {
    function getBestRun(runs: Run[]): Run | undefined {
        let best: Run | undefined = undefined

        for (const run of runs) {
            if (best === undefined || run.end - run.start > best.end - best.start) {
                best = run
            }
        }

        return best
    }
    function getBestRunPercent(runs: Run[]) {
        const runsPercent: number[] = []
        for (const run of runs) {
            runsPercent.push(run.end - run.start)
        }
        return Math.max(...runsPercent)
    }
    const best = getBestRun(level.progress)
    const bestPercentage = getBestRunPercent(level.progress)
    return (
        <div className="border-4 w-fit p-4 gd-text">
            <p>{level.name}</p>
            <p>{level.difficulty}</p>
            <p>{best ? `${best.start}%-${best.end}% (${bestPercentage}%)` : 'No runs yet'}</p>
        </div>
    );
}