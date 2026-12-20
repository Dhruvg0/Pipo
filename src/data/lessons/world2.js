// World 2: Loop Lagoon – Control Flow (9 lessons, 18 exercises)
// Run `npm run verify:lessons` after editing: it executes every example and every solution in real Python.
//
// Extra check option for this world:  set: { name: 'pythonLiteral' }
// replaces the learner's "name = ..." line before running, so one program can be tested with many values.
export const world2Lessons = [
  {
    id: 1, slug: 'if-statements', title: 'Making decisions with if', minutes: 7,
    intro: 'Programs get interesting when they can choose what to do.',
    sections: [
      {
        heading: 'Asking a question',
        body: [
          'An `if` statement runs some code only when a condition is **true**. The condition is usually a comparison like `temperature > 25`, which gives `True` or `False`.',
          'Notice the **colon** at the end of the `if` line, and the **indented** line below it (4 spaces). The indented code is the block that runs when the condition is true.',
        ],
        code: 'temperature = 30\nif temperature > 25:\n    print("It is hot!")\nprint("Done")',
        output: 'It is hot!\nDone',
      },
      {
        heading: 'When the answer is no',
        body: ['If the condition is false, Python skips the indented block and carries on with the first line that is not indented.'],
        code: 'temperature = 15\nif temperature > 25:\n    print("It is hot!")\nprint("Done")',
        output: 'Done',
      },
      {
        heading: 'Indentation is the rule',
        body: ['Every line indented under the `if` belongs to it. The first line pushed back to the left is outside the `if` and always runs.'],
        code: 'score = 100\nif score == 100:\n    print("Perfect score!")\n    print("You earn a trophy")\nprint("Game over")',
        output: 'Perfect score!\nYou earn a trophy\nGame over',
      },
    ],
    takeaways: ['`if condition:` runs its block only when the condition is true.', 'End the `if` line with a colon `:`.', 'Indent the block with 4 spaces.', 'Un-indented code runs either way.'],
    exercises: [
      {
        id: '2-1-a', title: 'Passing grade',
        prompt: 'If `score` is 50 or more, print **Pass**. If it is lower, print nothing.',
        starter: 'score = 72\n# Write your if statement below\n',
        hint: 'Compare with >= : if score >= 50:  then indent the print line.',
        solution: 'score = 72\nif score >= 50:\n    print("Pass")',
        checks: [
          { type: 'output', label: 'Prints Pass for a score of 72', set: { score: '72' }, expected: 'Pass' },
          { type: 'output', label: 'Prints Pass for exactly 50', set: { score: '50' }, expected: 'Pass' },
          { type: 'output', label: 'Prints nothing for a score of 30', set: { score: '30' }, expected: '' },
        ],
      },
      {
        id: '2-1-b', title: 'Even number',
        prompt: 'If `number` is even, print **Even**. If it is odd, print nothing. (An even number has a remainder of 0 when divided by 2.)',
        starter: 'number = 8\n# Check if number is even\n',
        hint: 'The remainder operator is %. Even numbers satisfy number % 2 == 0.',
        solution: 'number = 8\nif number % 2 == 0:\n    print("Even")',
        checks: [
          { type: 'output', label: 'Prints Even for 8', set: { number: '8' }, expected: 'Even' },
          { type: 'output', label: 'Prints nothing for 7', set: { number: '7' }, expected: '' },
          { type: 'source', label: 'Uses the % operator', pattern: '%', message: 'Use % to find the remainder of number divided by 2.' },
        ],
      },
    ],
  },
  {
    id: 2, slug: 'if-else', title: 'if and else', minutes: 7,
    intro: 'Give your program two paths: one for yes and one for no.',
    sections: [
      {
        heading: 'Two paths',
        body: ['Add `else:` to run code when the condition is **false**. Exactly one of the two blocks always runs.'],
        code: 'age = 15\nif age >= 18:\n    print("You can vote")\nelse:\n    print("Too young to vote")',
        output: 'Too young to vote',
      },
      {
        heading: 'Comparing text',
        body: ['Use `==` to check if two strings are the same. Be careful: text comparison is **case-sensitive**, so `"Pipo"` and `"pipo"` are different.'],
        code: 'password = "pipo123"\nif password == "pipo123":\n    print("Welcome in!")\nelse:\n    print("Wrong password")',
        output: 'Welcome in!',
      },
      {
        heading: 'Decisions from input',
        body: ['Combine `input()` with `if` and `else` to react to the user. Remember to convert numbers with `int()`.'],
        inputs: ['7'],
        code: 'print("Enter a number:")\nn = int(input())\nif n % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
        output: 'Enter a number:\nodd',
      },
    ],
    takeaways: ['`else:` runs when the `if` condition is false.', 'Exactly one branch runs.', 'Use `==` to compare, and remember text is case-sensitive.'],
    exercises: [
      {
        id: '2-2-a', title: 'Ticket price',
        prompt: 'If `age` is under 12 print **Child ticket**, otherwise print **Adult ticket**.',
        starter: 'age = 10\n# Print the right ticket type\n',
        hint: 'if age < 12: ... else: ...',
        solution: 'age = 10\nif age < 12:\n    print("Child ticket")\nelse:\n    print("Adult ticket")',
        checks: [
          { type: 'output', label: 'Age 10 gets a child ticket', set: { age: '10' }, expected: 'Child ticket' },
          { type: 'output', label: 'Age 30 gets an adult ticket', set: { age: '30' }, expected: 'Adult ticket' },
          { type: 'output', label: 'Age 12 gets an adult ticket', set: { age: '12' }, expected: 'Adult ticket' },
        ],
      },
      {
        id: '2-2-b', title: 'Secret door',
        prompt: 'Read a password with `input()`. If it is exactly **open sesame** print **Access granted**, otherwise print **Access denied**.',
        starter: '# Read the password and check it\n',
        hint: 'Store input() in a variable, then compare it with == "open sesame".',
        solution: 'password = input()\nif password == "open sesame":\n    print("Access granted")\nelse:\n    print("Access denied")',
        checks: [
          { type: 'output', label: 'Accepts the right password', inputs: ['open sesame'], expected: 'Access granted', match: 'endsWith' },
          { type: 'output', label: 'Rejects a wrong password', inputs: ['nope'], expected: 'Access denied', match: 'endsWith' },
        ],
      },
    ],
  },
  {
    id: 3, slug: 'elif', title: 'More choices with elif', minutes: 8,
    intro: 'When two paths are not enough, chain as many as you need.',
    sections: [
      {
        heading: 'Many paths',
        body: ['`elif` means "else if". Python checks the conditions from top to bottom and runs the **first** one that is true. `else` at the end catches everything left over.'],
        code: 'score = 85\nif score >= 90:\n    print("Grade A")\nelif score >= 80:\n    print("Grade B")\nelif score >= 70:\n    print("Grade C")\nelse:\n    print("Keep practising")',
        output: 'Grade B',
      },
      {
        heading: 'Order matters',
        body: ['Because Python stops at the first true condition, the order is important. Here `95 >= 70` is true first, so the better grade is never reached. Always put the most specific condition first.'],
        code: 'score = 95\nif score >= 70:\n    print("Grade C")\nelif score >= 90:\n    print("Grade A")',
        output: 'Grade C',
      },
      {
        heading: 'elif versus separate ifs',
        body: ['A chain of `if` / `elif` runs **one** branch at most. Separate `if` statements are all checked independently, so several can run.'],
        code: 'x = 10\nif x > 5:\n    print("bigger than 5")\nif x > 8:\n    print("bigger than 8")',
        output: 'bigger than 5\nbigger than 8',
      },
    ],
    takeaways: ['`elif` adds more conditions to a chain.', 'Only the first true branch runs.', 'Put the most specific condition first.', 'Separate `if` lines are checked independently.'],
    exercises: [
      {
        id: '2-3-a', title: 'Traffic light',
        prompt: 'Print what to do for the colour in `light`: **green** prints **Go**, **yellow** prints **Slow down**, **red** prints **Stop**, anything else prints **Broken light**.',
        starter: 'light = "green"\n# Decide what to print\n',
        hint: 'Use if / elif / elif / else and compare light with == "green" and so on.',
        solution: 'light = "green"\nif light == "green":\n    print("Go")\nelif light == "yellow":\n    print("Slow down")\nelif light == "red":\n    print("Stop")\nelse:\n    print("Broken light")',
        checks: [
          { type: 'output', label: 'green', set: { light: '"green"' }, expected: 'Go' },
          { type: 'output', label: 'yellow', set: { light: '"yellow"' }, expected: 'Slow down' },
          { type: 'output', label: 'red', set: { light: '"red"' }, expected: 'Stop' },
          { type: 'output', label: 'anything else', set: { light: '"blue"' }, expected: 'Broken light' },
        ],
      },
      {
        id: '2-3-b', title: 'Weather words',
        prompt: 'Describe `temp`: 30 or more prints **Hot**, 20 or more prints **Warm**, 10 or more prints **Cool**, below 10 prints **Cold**.',
        starter: 'temp = 25\n# Print a word for the temperature\n',
        hint: 'Check the highest limit first: if temp >= 30, then elif temp >= 20, then elif temp >= 10, then else.',
        solution: 'temp = 25\nif temp >= 30:\n    print("Hot")\nelif temp >= 20:\n    print("Warm")\nelif temp >= 10:\n    print("Cool")\nelse:\n    print("Cold")',
        checks: [
          { type: 'output', label: '35 is Hot', set: { temp: '35' }, expected: 'Hot' },
          { type: 'output', label: '25 is Warm', set: { temp: '25' }, expected: 'Warm' },
          { type: 'output', label: 'exactly 20 is Warm', set: { temp: '20' }, expected: 'Warm' },
          { type: 'output', label: 'exactly 10 is Cool', set: { temp: '10' }, expected: 'Cool' },
          { type: 'output', label: '5 is Cold', set: { temp: '5' }, expected: 'Cold' },
        ],
      },
    ],
  },
  {
    id: 4, slug: 'and-or-not', title: 'Combining conditions', minutes: 8,
    intro: 'Use `and`, `or` and `not` to ask more than one question at once.',
    sections: [
      {
        heading: 'and: both must be true',
        body: ['`and` is true only when **both** sides are true.'],
        code: 'age = 25\nhas_ticket = True\nif age >= 18 and has_ticket:\n    print("Enter the concert")',
        output: 'Enter the concert',
      },
      {
        heading: 'or: at least one is true',
        body: ['`or` is true when **either** side (or both) is true. Remember each side needs its own full comparison: write `day == "Saturday" or day == "Sunday"`.'],
        code: 'day = "Sunday"\nif day == "Saturday" or day == "Sunday":\n    print("Weekend!")\nelse:\n    print("School day")',
        output: 'Weekend!',
      },
      {
        heading: 'not: flip the answer',
        body: ['`not` turns `True` into `False` and the other way round.'],
        code: 'raining = False\nif not raining:\n    print("Go outside")',
        output: 'Go outside',
      },
      {
        heading: 'Is it inside?',
        body: ['The `in` keyword checks whether some text appears inside other text. It gives `True` or `False`, so it works nicely in an `if`.'],
        code: 'word = "python"\nprint("py" in word)\nprint("z" in word)',
        output: 'True\nFalse',
      },
    ],
    takeaways: ['`and` needs both conditions true.', '`or` needs at least one true.', '`not` reverses True and False.', '`text in other_text` checks if it is inside.'],
    exercises: [
      {
        id: '2-4-a', title: 'Roller coaster',
        prompt: 'A rider can go on the ride only if their `height` is at least 120 **and** their `age` is at least 8. Print **Can ride** or **Cannot ride**.',
        starter: 'height = 150\nage = 10\n# Decide whether they can ride\n',
        hint: 'if height >= 120 and age >= 8: ... else: ...',
        solution: 'height = 150\nage = 10\nif height >= 120 and age >= 8:\n    print("Can ride")\nelse:\n    print("Cannot ride")',
        checks: [
          { type: 'output', label: 'Tall enough and old enough', set: { height: '150', age: '10' }, expected: 'Can ride' },
          { type: 'output', label: 'Too short', set: { height: '100', age: '10' }, expected: 'Cannot ride' },
          { type: 'output', label: 'Too young', set: { height: '150', age: '5' }, expected: 'Cannot ride' },
          { type: 'source', label: 'Uses and', pattern: '\\band\\b', message: 'Use the keyword and to combine both conditions.' },
        ],
      },
      {
        id: '2-4-b', title: 'Vowel or consonant',
        prompt: 'Print **Vowel** if the single letter in `letter` is a, e, i, o or u. Otherwise print **Consonant**.',
        starter: 'letter = "e"\n# Print Vowel or Consonant\n',
        hint: 'Either chain five comparisons with or, or use: if letter in "aeiou":',
        solution: 'letter = "e"\nif letter in "aeiou":\n    print("Vowel")\nelse:\n    print("Consonant")',
        checks: [
          { type: 'output', label: 'e is a vowel', set: { letter: '"e"' }, expected: 'Vowel' },
          { type: 'output', label: 'a is a vowel', set: { letter: '"a"' }, expected: 'Vowel' },
          { type: 'output', label: 'u is a vowel', set: { letter: '"u"' }, expected: 'Vowel' },
          { type: 'output', label: 'z is a consonant', set: { letter: '"z"' }, expected: 'Consonant' },
        ],
      },
    ],
  },
  {
    id: 5, slug: 'for-loops', title: 'Repeating with for', minutes: 8,
    intro: 'Loops let the computer repeat work so you do not have to.',
    sections: [
      {
        heading: 'Repeat a block',
        body: ['A `for` loop repeats an indented block. `range(3)` means "do it 3 times". You already met this idea in Code Quest!'],
        code: 'for i in range(3):\n    print("Hello!")',
        output: 'Hello!\nHello!\nHello!',
      },
      {
        heading: 'The counter variable',
        body: ['The loop variable (`i` here) takes a new value each time round. With `range(5)` it counts `0, 1, 2, 3, 4`. It starts at 0 and stops **before** 5.'],
        code: 'for i in range(5):\n    print(i)',
        output: '0\n1\n2\n3\n4',
      },
      {
        heading: 'Choosing where to start',
        body: ['`range(start, stop)` begins at `start` and stops just before `stop`.'],
        code: 'for n in range(1, 6):\n    print(n)',
        output: '1\n2\n3\n4\n5',
      },
      {
        heading: 'Counting in steps',
        body: ['A third number is the **step**: how much to add each time.'],
        code: 'for n in range(0, 10, 3):\n    print(n)',
        output: '0\n3\n6\n9',
      },
      {
        heading: 'Counting backwards',
        body: ['Use a negative step to count down. `range(3, 0, -1)` goes 3, 2, 1 and stops before 0.'],
        code: 'for n in range(3, 0, -1):\n    print(n)\nprint("Go!")',
        output: '3\n2\n1\nGo!',
      },
      {
        heading: 'Adding things up',
        body: ['A common pattern: make a variable that starts at 0, and add to it inside the loop. This is called a **running total**.'],
        code: 'total = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)',
        output: '10',
      },
    ],
    takeaways: ['`for i in range(n)` repeats `n` times.', '`range(start, stop, step)` controls the counting.', 'The stop value is never included.', 'A running total starts at 0 and grows in the loop.'],
    exercises: [
      {
        id: '2-5-a', title: 'Rocket countdown',
        prompt: 'Print the numbers **5, 4, 3, 2, 1** each on its own line, then print **Liftoff!**',
        starter: '# Count down from 5, then print Liftoff!\n',
        hint: 'range(5, 0, -1) counts 5, 4, 3, 2, 1. Print Liftoff! after the loop, not inside it.',
        solution: 'for n in range(5, 0, -1):\n    print(n)\nprint("Liftoff!")',
        checks: [
          { type: 'output', label: 'Counts down then lifts off', expected: '5\n4\n3\n2\n1\nLiftoff!' },
          { type: 'source', label: 'Uses a for loop with range()', pattern: 'for\\s+\\w+\\s+in\\s+range\\(', message: 'Use a for loop with range() instead of typing every line.' },
        ],
      },
      {
        id: '2-5-b', title: 'Add the even numbers',
        prompt: 'Use a loop to add up the even numbers from 2 to 20 (2 + 4 + 6 + ... + 20) and print the total.',
        starter: 'total = 0\n# Add the even numbers 2, 4, ... 20 in a loop\n\nprint(total)',
        hint: 'for n in range(2, 21, 2): then total = total + n inside the loop.',
        solution: 'total = 0\nfor n in range(2, 21, 2):\n    total = total + n\nprint(total)',
        checks: [
          { type: 'output', label: 'Prints 110', expected: '110' },
          { type: 'source', label: 'Uses a for loop with range()', pattern: 'for\\s+\\w+\\s+in\\s+range\\(', message: 'Use a for loop with range() to do the adding.' },
        ],
      },
    ],
  },
  {
    id: 6, slug: 'loops-and-text', title: 'Loops with text and decisions', minutes: 8,
    intro: 'Loop over letters and combine loops with if statements.',
    sections: [
      {
        heading: 'Looping over text',
        body: ['A `for` loop can walk through a string one character at a time. No `range()` needed.'],
        code: 'for letter in "pipo":\n    print(letter)',
        output: 'p\ni\np\no',
      },
      {
        heading: 'A loop with an if inside',
        body: ['Put an `if` inside a loop to act only on some items. Each level of nesting is indented 4 more spaces. This program counts the letter `a`.'],
        code: 'word = "banana"\ncount = 0\nfor letter in word:\n    if letter == "a":\n        count = count + 1\nprint(count)',
        output: '3',
      },
      {
        heading: 'Printing on one line',
        body: ['`print()` normally ends with a new line. Add `end=" "` to put a space there instead. A bare `print()` afterwards finishes the line.'],
        code: 'for i in range(1, 6):\n    print(i, end=" ")\nprint()',
        output: '1 2 3 4 5',
      },
    ],
    takeaways: ['`for letter in text:` visits each character.', 'You can nest an `if` inside a loop.', '`print(x, end=" ")` stays on the same line.'],
    exercises: [
      {
        id: '2-6-a', title: 'Count the letter e',
        prompt: 'Count how many times the letter **e** appears in `word` and print the count.',
        starter: 'word = "excellence"\ncount = 0\n# Loop through word and count the letter e\n\nprint(count)',
        hint: 'for letter in word: if letter == "e": count = count + 1',
        solution: 'word = "excellence"\ncount = 0\nfor letter in word:\n    if letter == "e":\n        count = count + 1\nprint(count)',
        checks: [
          { type: 'output', label: 'excellence has 4 e', set: { word: '"excellence"' }, expected: '4' },
          { type: 'output', label: 'banana has 0 e', set: { word: '"banana"' }, expected: '0' },
          { type: 'output', label: 'eerie has 3 e', set: { word: '"eerie"' }, expected: '3' },
        ],
      },
      {
        id: '2-6-b', title: 'Spell it in capitals',
        prompt: 'Print each letter of `word` on its own line, in capital letters.',
        starter: 'word = "pipo"\n# Print every letter in capitals\n',
        hint: 'Loop with for letter in word: and print(letter.upper()).',
        solution: 'word = "pipo"\nfor letter in word:\n    print(letter.upper())',
        checks: [
          { type: 'output', label: 'pipo', set: { word: '"pipo"' }, expected: 'P\nI\nP\nO' },
          { type: 'output', label: 'cat', set: { word: '"cat"' }, expected: 'C\nA\nT' },
          { type: 'source', label: 'Uses a for loop', pattern: '\\bfor\\b', message: 'Use a for loop over the letters of word.' },
        ],
      },
    ],
  },
  {
    id: 7, slug: 'while-loops', title: 'Repeating with while', minutes: 8,
    intro: 'Keep going until something changes, even when you do not know how long that takes.',
    sections: [
      {
        heading: 'Repeat while true',
        body: ['A `while` loop keeps repeating **as long as** its condition is true. The condition is checked before every round. Something inside the loop must change, or it will never stop.'],
        code: 'count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint("Liftoff!")',
        output: '3\n2\n1\nLiftoff!',
      },
      {
        heading: 'When you do not know how many times',
        body: ['Use `while` when the number of repeats is not known in advance. How many times does it take to double 1 until it reaches 100?'],
        code: 'money = 1\nwhile money < 100:\n    money = money * 2\nprint(money)',
        output: '128',
      },
      {
        heading: 'Asking until it is right',
        body: ['`while` is perfect for asking again until the user gives a good answer. Read once before the loop, then read again at the end of each round.', 'Watch out for **infinite loops**: if the condition never becomes false the program never ends. Pipo will stop your code after a few seconds if that happens.'],
        inputs: ['3', '9', '7'],
        code: 'print("Guess the secret number")\nguess = int(input())\nwhile guess != 7:\n    print("Wrong, try again")\n    guess = int(input())\nprint("You got it!")',
        output: 'Guess the secret number\nWrong, try again\nWrong, try again\nYou got it!',
      },
    ],
    takeaways: ['`while condition:` repeats while the condition is true.', 'Change something inside the loop so it can end.', 'Use `while` when you do not know how many repeats you need.', '`!=` means "not equal".'],
    exercises: [
      {
        id: '2-7-a', title: 'Growing plant',
        prompt: 'A plant is 1 cm tall and doubles in height every week. Use a `while` loop to find how many weeks until it is at least 100 cm tall, then print the number of weeks.',
        starter: 'height = 1\nweeks = 0\n# Use a while loop to double the height each week\n\nprint(weeks)',
        hint: 'while height < 100: double the height (height = height * 2) and add 1 to weeks.',
        solution: 'height = 1\nweeks = 0\nwhile height < 100:\n    height = height * 2\n    weeks = weeks + 1\nprint(weeks)',
        checks: [
          { type: 'output', label: 'Prints 7', expected: '7' },
          { type: 'source', label: 'Uses a while loop', pattern: '\\bwhile\\b', message: 'Use a while loop.' },
        ],
      },
      {
        id: '2-7-b', title: 'Password gate',
        prompt: 'Keep reading words with `input()` until the user types **pipo**, then print **Welcome!**',
        starter: '# Keep asking until the word is pipo\n',
        hint: 'Read once first, then: while word != "pipo": read again. Print Welcome! after the loop.',
        solution: 'word = input()\nwhile word != "pipo":\n    word = input()\nprint("Welcome!")',
        checks: [
          { type: 'output', label: 'Correct on the first try', inputs: ['pipo'], expected: 'Welcome!', match: 'endsWith' },
          { type: 'output', label: 'Correct on the third try', inputs: ['a', 'b', 'pipo'], expected: 'Welcome!', match: 'endsWith' },
          { type: 'output', label: 'Correct on the fourth try', inputs: ['x', 'y', 'z', 'pipo'], expected: 'Welcome!', match: 'endsWith' },
          { type: 'source', label: 'Uses a while loop', pattern: '\\bwhile\\b', message: 'Use a while loop.' },
        ],
      },
    ],
  },
  {
    id: 8, slug: 'break-and-continue', title: 'break and continue', minutes: 8,
    intro: 'Take control of a loop: stop it early or skip a round.',
    sections: [
      {
        heading: 'break stops the loop',
        body: ['`break` jumps out of the loop immediately. Python carries on with the first line after the loop.'],
        code: 'for n in range(1, 10):\n    if n == 4:\n        break\n    print(n)\nprint("Stopped")',
        output: '1\n2\n3\nStopped',
      },
      {
        heading: 'continue skips a round',
        body: ['`continue` skips the rest of the current round and jumps straight to the next one.'],
        code: 'for n in range(1, 6):\n    if n == 3:\n        continue\n    print(n)',
        output: '1\n2\n4\n5',
      },
      {
        heading: 'while True and break',
        body: ['`while True:` loops forever, so you need a `break` to leave. This is a handy pattern for menus and chat-style programs.'],
        inputs: ['hi', 'yo', 'quit'],
        code: 'while True:\n    word = input()\n    if word == "quit":\n        break\n    print("You said " + word)\nprint("Bye")',
        output: 'You said hi\nYou said yo\nBye',
      },
    ],
    takeaways: ['`break` ends the loop right away.', '`continue` skips to the next round.', '`while True:` plus `break` is a common pattern.'],
    exercises: [
      {
        id: '2-8-a', title: 'First multiple of 7',
        prompt: 'Print only the **first** number from 51 to 99 that 7 divides evenly, then stop the loop with `break`. Right now the loop prints every number.',
        starter: '# Print only the FIRST number from 51 to 99 that 7 divides evenly, then stop\nfor number in range(51, 100):\n    print(number)',
        hint: 'Inside the loop: if number % 7 == 0: print(number) and then break.',
        solution: 'for number in range(51, 100):\n    if number % 7 == 0:\n        print(number)\n        break',
        checks: [
          { type: 'output', label: 'Prints 56', expected: '56' },
          { type: 'source', label: 'Uses break', pattern: '\\bbreak\\b', message: 'Use break to stop the loop after you find it.' },
        ],
      },
      {
        id: '2-8-b', title: 'Skip the threes',
        prompt: 'Print the numbers 1 to 10, but **skip** every multiple of 3. Use `continue`.',
        starter: '# Print 1 to 10 but skip the multiples of 3\nfor number in range(1, 11):\n    print(number)',
        hint: 'At the top of the loop: if number % 3 == 0: continue',
        solution: 'for number in range(1, 11):\n    if number % 3 == 0:\n        continue\n    print(number)',
        checks: [
          { type: 'output', label: 'Prints 1 2 4 5 7 8 10', expected: '1\n2\n4\n5\n7\n8\n10' },
          { type: 'source', label: 'Uses continue', pattern: '\\bcontinue\\b', message: 'Use continue to skip the multiples of 3.' },
        ],
      },
    ],
  },
  {
    id: 9, slug: 'mini-project', title: 'Mini project: games & puzzles', minutes: 12,
    intro: 'Put loops and decisions together in two classic programs.',
    sections: [
      {
        heading: 'Loops plus decisions',
        body: ['Most real programs mix a loop with an `if`. This one adds up only the odd numbers from 1 to 10. Read it slowly and predict the answer before looking at the output.'],
        code: 'total = 0\nfor n in range(1, 11):\n    if n % 2 == 1:\n        total = total + n\nprint(total)',
        output: '25',
      },
      {
        heading: 'Your turn',
        body: [
          'First is the famous **FizzBuzz** puzzle, used to check that people can combine loops and decisions. Then you will build a number guessing game.',
          'Tip: for FizzBuzz, check the combined case (multiple of 3 **and** 5) first. Remember that order matters in an `if` / `elif` chain!',
        ],
      },
    ],
    takeaways: ['Loops repeat, `if` decides.', 'Order matters in `if` / `elif` chains.', 'Break big problems into small steps and test often.'],
    exercises: [
      {
        id: '2-9-a', title: 'FizzBuzz',
        prompt: 'Print the numbers from 1 to 15, one per line. But for multiples of 3 print **Fizz**, for multiples of 5 print **Buzz**, and for multiples of both 3 and 5 print **FizzBuzz**.',
        starter: '# FizzBuzz: numbers 1 to 15\n',
        hint: 'Loop with range(1, 16). Check n % 3 == 0 and n % 5 == 0 first, then 3, then 5, else print the number.',
        solution: 'for n in range(1, 16):\n    if n % 3 == 0 and n % 5 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)',
        checks: [
          { type: 'output', label: 'Prints the correct FizzBuzz sequence', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' },
          { type: 'source', label: 'Uses a loop', pattern: '\\bfor\\b|\\bwhile\\b', message: 'Use a loop instead of printing every line by hand.' },
        ],
      },
      {
        id: '2-9-b', title: 'Guessing game',
        prompt: 'The secret number is 7. Keep reading guesses with `input()` (no prompt text). For each wrong guess print **Too low** or **Too high**. When the guess is right print **Correct!** and stop. Do not print anything else.',
        starter: 'secret = 7\n# Keep reading guesses until the player gets it right\n',
        hint: 'Use while True: read a guess with int(input()). If guess < secret print Too low, elif guess > secret print Too high, else print Correct! and break.',
        solution: 'secret = 7\nwhile True:\n    guess = int(input())\n    if guess < secret:\n        print("Too low")\n    elif guess > secret:\n        print("Too high")\n    else:\n        print("Correct!")\n        break',
        checks: [
          { type: 'output', label: 'Guesses 3, 10, 7', inputs: ['3', '10', '7'], expected: 'Too low\nToo high\nCorrect!' },
          { type: 'output', label: 'Guesses 7 straight away', inputs: ['7'], expected: 'Correct!' },
          { type: 'output', label: 'Guesses 9, 8, 2, 7', inputs: ['9', '8', '2', '7'], expected: 'Too high\nToo high\nToo low\nCorrect!' },
        ],
      },
    ],
  },
]
