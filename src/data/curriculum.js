// Edit this file to change the worlds shown on the map, the stats strip and the dashboard.
// Totals are derived automatically. `kind` picks the 3D island scenery, `grass` its colour.
export const modules = [
  { id: 1, available: true, kind: 'home', grass: '#6ee7a0', title: 'Python Foundations', world: 'Hello Meadow', level: 'Beginner', lessons: 8, exercises: 16,
    summary: 'Variables, data types, input and output — your first working programs.',
    topics: ['Variables', 'Strings', 'Numbers', 'print() & input()'] },
  { id: 2, available: false, kind: 'loop', grass: '#5eead4', title: 'Control Flow', world: 'Loop Lagoon', level: 'Beginner', lessons: 9, exercises: 18,
    summary: 'Teach your code to make decisions and repeat work with conditions and loops.',
    topics: ['if / elif / else', 'for loops', 'while loops', 'Boolean logic'] },
  { id: 3, available: false, kind: 'func', grass: '#ff8fc7', title: 'Functions', world: 'Function Forge', level: 'Beginner', lessons: 8, exercises: 17,
    summary: 'Package logic into reusable building blocks and keep your code tidy.',
    topics: ['def & return', 'Arguments', 'Scope', 'Lambda'] },
  { id: 4, available: false, kind: 'data', grass: '#ffd166', title: 'Data Structures', world: 'Crate Canyon', level: 'Intermediate', lessons: 9, exercises: 18,
    summary: 'Organise information with the collections Python gives you out of the box.',
    topics: ['Lists & tuples', 'Dictionaries', 'Sets', 'Comprehensions'] },
  { id: 5, available: false, kind: 'files', grass: '#ff9b7a', title: 'Files & Errors', world: 'Bug Basin', level: 'Intermediate', lessons: 8, exercises: 17,
    summary: 'Read and write data, handle failures gracefully and use libraries.',
    topics: ['File I/O', 'Exceptions', 'Modules', 'pip packages'] },
  { id: 6, available: false, kind: 'castle', grass: '#a5b4fc', title: 'Objects & Projects', world: 'Class Citadel', level: 'Intermediate', lessons: 9, exercises: 20,
    summary: 'Model the world with classes, then put everything together in a capstone.',
    topics: ['Classes', 'Inheritance', 'Testing basics', 'Capstone project'] },
]

const sum = (key) => modules.reduce((total, m) => total + m[key], 0)
const roundDown = (n) => Math.floor(n / 10) * 10

export const totals = {
  modules: modules.length,
  lessons: sum('lessons'),
  exercises: sum('exercises'),
  lessonsLabel: roundDown(sum('lessons')),
  exercisesLabel: roundDown(sum('exercises')),
}
