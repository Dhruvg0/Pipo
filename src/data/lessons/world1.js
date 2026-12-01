// World 1: Hello Meadow – Python Foundations (8 lessons, 16 exercises)
// Run `npm run verify:lessons` after editing: it executes every example and every solution in real Python.
//
// Text supports `inline code` and **bold**.
// Check types: { type: 'output', expected, inputs?, match?: 'exact'|'endsWith'|'contains' }
//              { type: 'assert', code }   (Python assertions run after the learner's code)
//              { type: 'source', pattern, message }   (regular expression on the learner's code)
export const world1Lessons = [
  {
    id: 1, slug: 'first-program', title: 'Your first program', minutes: 5,
    intro: 'Every programmer starts here: making the computer say something.',
    sections: [
      {
        heading: 'Meet print()',
        body: [
          'A program is a list of instructions the computer follows from top to bottom. The simplest instruction is `print()`, which shows something on the screen.',
          'Text goes inside quotes. Programmers call text a **string**. The quotes tell Python "this is text, not a command".',
        ],
        code: 'print("Hello, world!")',
        output: 'Hello, world!',
      },
      {
        heading: 'One instruction per line',
        body: ['Python runs your lines in order, one after another. Each `print()` starts a new line of output.'],
        code: 'print("Welcome to Pipo!")\nprint("Let us learn Python.")',
        output: 'Welcome to Pipo!\nLet us learn Python.',
      },
      {
        heading: 'Notes to yourself',
        body: ['Anything after a `#` is a **comment**. Python ignores it, so you can leave notes for yourself and other people.'],
        code: '# Say hi\nprint("Hi!")  # this part is ignored too',
        output: 'Hi!',
      },
    ],
    takeaways: ['`print()` shows text on the screen.', 'Text must be wrapped in quotes.', 'Python runs lines from top to bottom.', 'Comments start with `#` and are ignored.'],
    exercises: [
      {
        id: '1-1-a', title: 'Say hello',
        prompt: 'Use `print()` to display exactly: **Hello, Pipo!**',
        starter: '# Write your code below\n',
        hint: 'Put the text in quotes inside the brackets: print("...")',
        solution: 'print("Hello, Pipo!")',
        checks: [{ type: 'output', label: 'Prints Hello, Pipo!', expected: 'Hello, Pipo!' }],
      },
      {
        id: '1-1-b', title: 'Two lines',
        prompt: 'Print two lines. First **I am learning Python**, then **This is fun!**',
        starter: '# Use two print() lines\n',
        hint: 'Each print() creates one line of output. Write two of them, one under the other.',
        solution: 'print("I am learning Python")\nprint("This is fun!")',
        checks: [{ type: 'output', label: 'Prints both lines in order', expected: 'I am learning Python\nThis is fun!' }],
      },
    ],
  },
  {
    id: 2, slug: 'variables', title: 'Variables', minutes: 6,
    intro: 'Give a value a name so you can use it again and again.',
    sections: [
      {
        heading: 'Boxes with names',
        body: [
          'A **variable** is a name that stores a value. Use `=` to put a value into it. This is called **assignment**.',
          'Once a variable exists you can use its name instead of the value. Notice there are no quotes around the variable name inside `print()`.',
        ],
        code: 'name = "Pipo"\nscore = 10\nprint(name)\nprint(score)',
        output: 'Pipo\n10',
      },
      {
        heading: 'Changing a variable',
        body: ['Variables can change. Python works out the right side first, then stores the result back in the variable.'],
        code: 'score = 10\nscore = score + 5\nprint(score)',
        output: '15',
      },
      {
        heading: 'Naming rules',
        body: [
          'Names can contain letters, numbers and underscores, but cannot start with a number or contain spaces. Names are **case-sensitive**, so `Score` and `score` are different.',
          'Programmers usually write names in lowercase with underscores: `player_name`. This style is called snake_case.',
        ],
        code: 'player_name = "Pipo"\nprint(player_name)',
        output: 'Pipo',
      },
    ],
    takeaways: ['`=` stores a value in a variable.', 'You can reuse and change variables.', 'Use clear snake_case names.', 'No quotes around a variable name when you use it.'],
    exercises: [
      {
        id: '1-2-a', title: 'Make a variable',
        prompt: 'Create a variable called `city` that stores the text **Paris**.',
        starter: '# Create the variable below\n',
        hint: 'Write the name, an equals sign, then the text in quotes.',
        solution: 'city = "Paris"',
        checks: [
          {
            type: 'assert', label: 'city is "Paris"',
            code: "assert 'city' in globals(), 'Create a variable called city.'\nassert city == 'Paris', 'city should store the text \"Paris\".'",
          },
        ],
      },
      {
        id: '1-2-b', title: 'Lose a life',
        prompt: 'The player just lost a life! Change `lives` by subtracting 1 from itself, so the program prints **2**.',
        starter: 'lives = 3\n# Subtract 1 from lives here\n\nprint(lives)',
        hint: 'Use the variable on both sides: lives = lives - 1',
        solution: 'lives = 3\nlives = lives - 1\nprint(lives)',
        checks: [
          { type: 'output', label: 'Prints 2', expected: '2' },
          { type: 'source', label: 'Uses lives to change lives', pattern: 'lives\\s*(=\\s*lives\\s*-\\s*1|-=\\s*1)', message: 'Change lives using lives itself, for example: lives = lives - 1' },
        ],
      },
    ],
  },
  {
    id: 3, slug: 'numbers-and-math', title: 'Numbers & math', minutes: 7,
    intro: 'Turn Python into a powerful calculator.',
    sections: [
      {
        heading: 'Whole numbers and decimals',
        body: ['Python has two kinds of numbers. **Integers** (`int`) are whole numbers like `7`. **Floats** are numbers with a decimal point like `3.5`.', 'The basic operators are `+`, `-`, `*` (times) and `/` (divide). Division always gives a float.'],
        code: 'print(7 + 3)\nprint(7 - 3)\nprint(7 * 3)\nprint(7 / 2)',
        output: '10\n4\n21\n3.5',
      },
      {
        heading: 'Three special operators',
        body: ['`//` divides and drops the decimal part. `%` gives the **remainder**. `**` raises to a power.'],
        code: 'print(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)',
        output: '3\n1\n8',
      },
      {
        heading: 'Order of operations',
        body: ['Python follows the same rules as maths: multiplication happens before addition. Use brackets to choose the order yourself.'],
        code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
        output: '14\n20',
      },
    ],
    takeaways: ['`int` is a whole number, `float` has decimals.', '`//` drops decimals, `%` is the remainder, `**` is a power.', 'Brackets control the order.'],
    exercises: [
      {
        id: '1-3-a', title: 'Minutes in a day',
        prompt: 'There are 24 hours in a day and 60 minutes in an hour. Print how many minutes are in a day using multiplication.',
        starter: '# Print the number of minutes in a day\n',
        hint: 'Multiply 24 by 60 inside print().',
        solution: 'print(24 * 60)',
        checks: [
          { type: 'output', label: 'Prints 1440', expected: '1440' },
          { type: 'source', label: 'Uses multiplication', pattern: '\\*', message: 'Use multiplication (*) to work it out.' },
        ],
      },
      {
        id: '1-3-b', title: 'Share the cookies',
        prompt: 'Print how many whole cookies each friend gets (first line), then how many are left over (second line).',
        starter: 'total_cookies = 17\nfriends = 5\n# First print the whole cookies each friend gets\n# Then print the cookies left over\n',
        hint: 'Whole cookies each: total_cookies // friends. Left over: total_cookies % friends.',
        solution: 'total_cookies = 17\nfriends = 5\nprint(total_cookies // friends)\nprint(total_cookies % friends)',
        checks: [
          { type: 'output', label: 'Prints 3 then 2', expected: '3\n2' },
          { type: 'source', label: 'Uses // for whole cookies', pattern: '//', message: 'Use // to divide and drop the decimals.' },
          { type: 'source', label: 'Uses % for leftovers', pattern: '%', message: 'Use % to get the remainder.' },
        ],
      },
    ],
  },
  {
    id: 4, slug: 'strings', title: 'Strings', minutes: 7,
    intro: 'Text is everywhere in programs. Learn to join it, repeat it and look inside it.',
    sections: [
      {
        heading: 'Joining and repeating',
        body: ['Strings can use single or double quotes. Use `+` to join strings together (**concatenation**) and `*` to repeat them.'],
        code: 'first = "Py"\nsecond = "thon"\nprint(first + second)\nprint("ha" * 3)',
        output: 'Python\nhahaha',
      },
      {
        heading: 'Length and positions',
        body: ['`len()` tells you how many characters a string has. Each character has a position, called an **index**. Counting starts at **0**, and `-1` means the last character.'],
        code: 'word = "python"\nprint(len(word))\nprint(word[0])\nprint(word[1])\nprint(word[-1])',
        output: '6\np\ny\nn',
      },
    ],
    takeaways: ['`+` joins strings, `*` repeats them.', '`len()` counts characters.', 'Indexes start at 0; `-1` is the last character.'],
    exercises: [
      {
        id: '1-4-a', title: 'Full name',
        prompt: 'Print the full name **Ada Lovelace** by joining the two variables with a space between them.',
        starter: 'first_name = "Ada"\nlast_name = "Lovelace"\n# Print the full name below\n',
        hint: 'Join three pieces: first_name + " " + last_name',
        solution: 'first_name = "Ada"\nlast_name = "Lovelace"\nprint(first_name + " " + last_name)',
        checks: [
          { type: 'output', label: 'Prints Ada Lovelace', expected: 'Ada Lovelace' },
          { type: 'source', label: 'Uses both variables', pattern: 'print\\([^)]*first_name[^)]*last_name', message: 'Use the two variables inside print() instead of typing the names again.' },
        ],
      },
      {
        id: '1-4-b', title: 'First letter and length',
        prompt: 'Print the first letter of `word` on one line, then its length on the next line.',
        starter: 'word = "adventure"\n# Print the first letter, then the length\n',
        hint: 'The first letter is word[0] and the length is len(word).',
        solution: 'word = "adventure"\nprint(word[0])\nprint(len(word))',
        checks: [
          { type: 'output', label: 'Prints a then 9', expected: 'a\n9' },
          { type: 'source', label: 'Uses an index', pattern: '\\[0\\]', message: 'Use word[0] to get the first letter.' },
          { type: 'source', label: 'Uses len()', pattern: 'len\\(', message: 'Use len() to count the letters.' },
        ],
      },
    ],
  },
  {
    id: 5, slug: 'string-methods-and-f-strings', title: 'String tools & f-strings', minutes: 7,
    intro: 'Change text with built-in tools and build sentences with f-strings.',
    sections: [
      {
        heading: 'String methods',
        body: ['A **method** is a tool attached to a value. You write the value, a dot, then the method name with brackets. Methods return a new string; the original does not change.'],
        code: 'name = "pipo the coder"\nprint(name.upper())\nprint(name.title())\nprint(name.replace("coder", "hero"))',
        output: 'PIPO THE CODER\nPipo The Coder\npipo the hero',
      },
      {
        heading: 'Cleaning up text',
        body: ['`strip()` removes extra spaces from the start and end. This is handy for text typed by people.'],
        code: 'messy = "   hello   "\nprint(messy.strip())\nprint(len(messy))\nprint(len(messy.strip()))',
        output: 'hello\n11\n5',
      },
      {
        heading: 'f-strings',
        body: ['Put an `f` before the opening quote, then place variables or small calculations inside `{ }`. Python fills them in. This is the easiest way to build sentences.'],
        code: 'name = "Pipo"\nlevel = 3\nprint(f"{name} reached level {level}!")\nprint(f"Next level: {level + 1}")',
        output: 'Pipo reached level 3!\nNext level: 4',
      },
    ],
    takeaways: ['Methods look like `text.upper()`.', '`upper()`, `title()`, `replace()` and `strip()` are common.', 'f-strings put values inside text with `{ }`.'],
    exercises: [
      {
        id: '1-5-a', title: 'Shout and title',
        prompt: 'Print `word` in capital letters, then print it in Title Case on the next line.',
        starter: 'word = "python is fun"\n# Print it in capitals, then in title case\n',
        hint: 'Use word.upper() and word.title() inside print().',
        solution: 'word = "python is fun"\nprint(word.upper())\nprint(word.title())',
        checks: [
          { type: 'output', label: 'Prints PYTHON IS FUN then Python Is Fun', expected: 'PYTHON IS FUN\nPython Is Fun' },
          { type: 'source', label: 'Uses upper()', pattern: '\\.upper\\(\\)', message: 'Use the upper() method.' },
          { type: 'source', label: 'Uses title()', pattern: '\\.title\\(\\)', message: 'Use the title() method.' },
        ],
      },
      {
        id: '1-5-b', title: 'Coins f-string',
        prompt: 'Use an f-string to print: **Sam has 25 coins!** Use the two variables inside it.',
        starter: 'name = "Sam"\ncoins = 25\n# Print the sentence with an f-string\n',
        hint: 'Start with f" then write {name} has {coins} coins! before the closing quote.',
        solution: 'name = "Sam"\ncoins = 25\nprint(f"{name} has {coins} coins!")',
        checks: [
          { type: 'output', label: 'Prints Sam has 25 coins!', expected: 'Sam has 25 coins!' },
          { type: 'source', label: 'Uses an f-string', pattern: 'f["\']', message: 'Put an f right before the opening quote.' },
          { type: 'source', label: 'Uses {name} and {coins}', pattern: '\\{name\\}[^\\n]*\\{coins\\}', message: 'Put {name} and {coins} inside the f-string.' },
        ],
      },
    ],
  },
  {
    id: 6, slug: 'getting-input', title: 'Getting input', minutes: 7,
    intro: 'Make programs interactive by asking the person using them a question.',
    sections: [
      {
        heading: 'input() asks a question',
        body: ['`input()` pauses the program and waits for the user to type something. Whatever they type comes back as a string, so store it in a variable.'],
        inputs: ['Sam'],
        code: 'print("What is your name?")\nname = input()\nprint("Nice to meet you, " + name + "!")',
        output: 'What is your name?\nNice to meet you, Sam!',
      },
      {
        heading: 'Input is always text',
        body: ['Even if the user types `12`, Python gives you the string `"12"`. To do maths you must convert it with `int()` (whole numbers) or `float()` (decimals).'],
        inputs: ['12'],
        code: 'print("How old are you?")\nage = int(input())\nprint(f"Next year you will be {age + 1}.")',
        output: 'How old are you?\nNext year you will be 13.',
      },
    ],
    takeaways: ['`input()` reads what the user types.', 'The result is always a string.', 'Use `int()` or `float()` to turn it into a number.'],
    exercises: [
      {
        id: '1-6-a', title: 'Friendly greeting',
        prompt: 'Read a name with `input()` and print **Hello, ** followed by the name and an exclamation mark. For the name Sam, print **Hello, Sam!**',
        starter: '# Read a name with input(), then greet them\n',
        hint: 'Store input() in a variable, then use an f-string: f"Hello, {name}!"',
        solution: 'name = input()\nprint(f"Hello, {name}!")',
        checks: [
          { type: 'output', label: 'Greets Sam', inputs: ['Sam'], expected: 'Hello, Sam!', match: 'endsWith' },
          { type: 'output', label: 'Greets Maya', inputs: ['Maya'], expected: 'Hello, Maya!', match: 'endsWith' },
        ],
      },
      {
        id: '1-6-b', title: 'Double it',
        prompt: 'Read a whole number with `input()`, double it and print the result. If the user types 21, print **42**.',
        starter: '# Read a number, double it, print it\n',
        hint: 'Convert first: number = int(input()). Then print(number * 2).',
        solution: 'number = int(input())\nprint(number * 2)',
        checks: [
          { type: 'output', label: 'Doubles 21', inputs: ['21'], expected: '42', match: 'endsWith' },
          { type: 'output', label: 'Doubles 5', inputs: ['5'], expected: '10', match: 'endsWith' },
          { type: 'source', label: 'Converts the text to a number', pattern: 'int\\(|float\\(', message: 'Convert the input to a number with int() before doing maths.' },
        ],
      },
    ],
  },
  {
    id: 7, slug: 'types-and-conversion', title: 'Types & conversion', minutes: 7,
    intro: 'Understand what kind of value you are holding and how to change it.',
    sections: [
      {
        heading: 'Every value has a type',
        body: ['`type()` tells you what kind of value you have. You have already met `int`, `float` and `str`. There is also `bool`, which is either `True` or `False`.'],
        code: 'print(type(5))\nprint(type(5.0))\nprint(type("5"))\nprint(type(True))',
        output: "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>",
      },
      {
        heading: 'Converting between types',
        body: ['`int()`, `float()` and `str()` convert a value to another type. The text `"5"` and the number `5` are different things, and Python will not mix them up for you.'],
        code: 'print(int("5") + 1)\nprint(str(5) + "!")\nprint(float("2.5") * 2)',
        output: '6\n5!\n5.0',
      },
      {
        heading: 'Comparisons make booleans',
        body: ['Comparing values gives `True` or `False`. Use `==` to check equality (a single `=` is assignment!), `!=` for not equal, and `>`, `<`, `>=`, `<=`.'],
        code: 'print(5 > 3)\nprint(5 == 6)\nprint(10 >= 10)',
        output: 'True\nFalse\nTrue',
      },
    ],
    takeaways: ['`type()` shows a value\'s type.', '`int()`, `float()`, `str()` convert types.', 'Comparisons produce `True` or `False`.', '`==` compares, `=` assigns.'],
    exercises: [
      {
        id: '1-7-a', title: 'Fix the fruit count',
        prompt: 'The number of apples is stored as text. Print the **total** number of fruits (apples plus bananas) as a number.',
        starter: 'apples = "3"\nbananas = 4\n# Print the total number of fruits\n',
        hint: 'Convert apples to a number first: int(apples) + bananas',
        solution: 'apples = "3"\nbananas = 4\nprint(int(apples) + bananas)',
        checks: [
          { type: 'output', label: 'Prints 7', expected: '7' },
          { type: 'source', label: 'Converts with int()', pattern: 'int\\(', message: 'Use int() to turn the text into a number.' },
        ],
      },
      {
        id: '1-7-b', title: 'Is it an adult ticket?',
        prompt: 'Store in `is_adult` whether `age` is at least 18, then print it. With age 20 the program should print **True**.',
        starter: 'age = 20\n# Store whether age is at least 18 in is_adult\n\nprint(is_adult)',
        hint: 'A comparison gives True or False: is_adult = age >= 18',
        solution: 'age = 20\nis_adult = age >= 18\nprint(is_adult)',
        checks: [
          { type: 'output', label: 'Prints True', expected: 'True' },
          { type: 'source', label: 'Uses a comparison', pattern: '[<>]=?', message: 'Compare age with 18 using >= (or >).' },
        ],
      },
    ],
  },
  {
    id: 8, slug: 'mini-project', title: 'Mini project: tiny tools', minutes: 10,
    intro: 'Combine everything from World 1 to build two little programs.',
    sections: [
      {
        heading: 'Rounding numbers',
        body: ['`round()` tidies up decimals. Give it a number and, optionally, how many decimal places to keep.'],
        code: 'print(round(3.14159, 2))\nprint(round(7.8))',
        output: '3.14\n8',
      },
      {
        heading: 'Example: a tip calculator',
        body: ['Real programs follow a simple recipe: **read** the input, **convert** it to numbers, **calculate**, then **print** the answer.'],
        inputs: ['50', '10'],
        code: 'print("Bill amount?")\nbill = float(input())\nprint("Tip percent?")\npercent = int(input())\ntip = round(bill * percent / 100, 2)\nprint(f"Tip: {tip}")',
        output: 'Bill amount?\nTip percent?\nTip: 5.0',
      },
      {
        heading: 'Your turn',
        body: ['The two exercises below use the same recipe. Plan the steps in your head first, then write the code. You can test with your own numbers using the Run button.'],
      },
    ],
    takeaways: ['Read, convert, calculate, print.', '`round(x, 2)` keeps two decimal places.', 'You can already build useful tools!'],
    exercises: [
      {
        id: '1-8-a', title: 'Future age greeter',
        prompt: 'Read a name, then an age (a whole number). Print: **Hi NAME! In 10 years you will be AGE.** For Sam who is 12, print **Hi Sam! In 10 years you will be 22.**',
        starter: '# Read a name, then an age, using input()\n# Then print the greeting\n',
        hint: 'Read two inputs in order. Convert the second to int(), then use an f-string with {age + 10}.',
        solution: 'name = input()\nage = int(input())\nprint(f"Hi {name}! In 10 years you will be {age + 10}.")',
        checks: [
          { type: 'output', label: 'Works for Sam, 12', inputs: ['Sam', '12'], expected: 'Hi Sam! In 10 years you will be 22.', match: 'endsWith' },
          { type: 'output', label: 'Works for Ava, 30', inputs: ['Ava', '30'], expected: 'Hi Ava! In 10 years you will be 40.', match: 'endsWith' },
        ],
      },
      {
        id: '1-8-b', title: 'Snack splitter',
        prompt: 'Read the total price of some snacks, then the number of friends. Print **Each person pays X**, where X is the price divided by the friends, rounded to 2 decimal places.',
        starter: '# 1) read the total price  2) read the number of friends\n# 3) work out the share  4) print it\n',
        hint: 'share = round(total / people, 2), then print(f"Each person pays {share}")',
        solution: 'total = float(input())\npeople = int(input())\nshare = round(total / people, 2)\nprint(f"Each person pays {share}")',
        checks: [
          { type: 'output', label: '10 split between 4', inputs: ['10', '4'], expected: 'Each person pays 2.5', match: 'endsWith' },
          { type: 'output', label: '9 split between 3', inputs: ['9', '3'], expected: 'Each person pays 3.0', match: 'endsWith' },
          { type: 'output', label: '10 split between 3 (rounded)', inputs: ['10', '3'], expected: 'Each person pays 3.33', match: 'endsWith' },
        ],
      },
    ],
  },
]
