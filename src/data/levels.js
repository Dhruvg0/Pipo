// Levels for the playable Code Quest on the landing page.
// dir: 0 = east, 1 = south, 2 = west, 3 = north.
export const XP_PER_LEVEL = 30

export const levels = [
  { id: 1, title: 'First steps', concept: 'Code runs top to bottom',
    w: 5, h: 3, start: { x: 0, y: 1, dir: 0 }, goal: { x: 3, y: 1 }, rocks: [],
    starter: '# Walk Pipo to the star\nmove()\n',
    hint: 'Each move() is one step forward. The star is 3 steps away.',
    chips: [{ label: 'move()', text: 'move()' }], requiresLoop: false },
  { id: 2, title: 'Loops', concept: 'for repeats code',
    w: 7, h: 3, start: { x: 0, y: 1, dir: 0 }, goal: { x: 6, y: 1 }, rocks: [],
    starter: '# 6 steps, but write less!\nfor i in range(2):\n    move()\n',
    hint: 'Change the 2 to a 6. A loop repeats every indented line under it.',
    chips: [{ label: 'move()', text: 'move()' }, { label: 'for loop', text: 'for i in range(3):\n    move()' }],
    requiresLoop: true },
  { id: 3, title: 'Turning', concept: 'Combine commands',
    w: 5, h: 4, start: { x: 0, y: 0, dir: 0 }, goal: { x: 4, y: 3 }, rocks: [],
    starter: '# Go east, then south\nfor i in range(4):\n    move()\n',
    hint: 'After the loop, add turn_right() to face south, then a loop of 3 moves.',
    chips: [{ label: 'move()', text: 'move()' }, { label: 'turn_left()', text: 'turn_left()' }, { label: 'turn_right()', text: 'turn_right()' }, { label: 'for loop', text: 'for i in range(3):\n    move()' }],
    requiresLoop: false },
  { id: 4, title: 'Around the rock', concept: 'Plan, then code',
    w: 5, h: 3, start: { x: 0, y: 1, dir: 0 }, goal: { x: 4, y: 1 }, rocks: [{ x: 2, y: 1 }],
    starter: '# A rock blocks the way!\nmove()\n',
    hint: 'Go up and around: turn_left(), move(), turn_right(), move() twice, then come back down.',
    chips: [{ label: 'move()', text: 'move()' }, { label: 'turn_left()', text: 'turn_left()' }, { label: 'turn_right()', text: 'turn_right()' }, { label: 'for loop', text: 'for i in range(2):\n    move()' }],
    requiresLoop: false },
]

export const ranks = ['Newbie', 'Explorer', 'Coder', 'Wizard', 'Pipo Master']
