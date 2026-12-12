export type Difficulty =
    | 'Auto'
    | 'Easy'
    | 'Normal'
    | 'Hard'
    | 'Harder'
    | 'Insane'
    | 'Easy Demon'
    | 'Medium Demon'
    | 'Hard Demon'
    | 'Insane Demon'
    | 'Extreme Demon'

export type Run = { start: number; end: number }

export type Level = {
    name: string
    difficulty: Difficulty
    progress: Run[]
    completed: boolean
}