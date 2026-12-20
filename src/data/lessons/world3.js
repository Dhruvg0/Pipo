// World 3: Function Forge – Functions (8 lessons, 17 exercises)
// Run `npm run verify:lessons` after editing: it executes every example and every solution in real Python.
//
// Checks here use { type: 'assert', code } to call the learner's own functions with several inputs.
// The helpers (returns, prints) live in ./helpers.js.
import { returns, prints } from './helpers.js'

export const world3Lessons = [
  {
    id: 1, slug: 'first-function', title: 'Your first function', minutes: 7,
    intro: 'Package a few lines of code under a name, then use it whenever you like.',
    sections: [
      {
        heading: 'Why functions?',
        body: [
          'A **function** is a named block of code. You write it once and run it as many times as you want. This saves typing and makes programs easier to read and fix.',
          'You have already used functions that Python gives you, like `print()` and `len()`. Now you will make your own.',
        ],
        code: 'def greet():\n    print("Hello!")\n    print("Welcome to the forge.")\n\ngreet()\ngreet()',
        output: 'Hello!\nWelcome to the forge.\nHello!\nWelcome to the forge.',
      },
      {
        heading: 'Defining versus calling',
        body: [
          'Start with `def`, then the function name, brackets and a colon. The indented lines are the **body**. Defining a function does **not** run it. Writing the name with brackets, `say_hi()`, **calls** it.',
        ],
        code: 'def say_hi():\n    print("Hi!")\n\nprint("Before")\nsay_hi()\nprint("After")',
        output: 'Before\nHi!\nAfter',
      },
      {
        heading: 'Choosing a good name',
        body: ['Name a function after what it does, usually starting with a verb, in snake_case: `show_score`, `print_banner`, `play_sound`. Python has to know a function before you call it, so define it above the line that uses it.'],
        code: 'def show_score():\n    print("Score: 10")\n\nshow_score()',
        output: 'Score: 10',
      },
    ],
    takeaways: ['`def name():` defines a function.', 'The body is indented.', 'Defining does not run it; calling `name()` does.', 'Define a function before you call it.'],
    exercises: [
      {
        id: '3-1-a', title: 'Shout function',
        prompt: 'Define a function called `shout` that prints **HEY!** Then call it once so you can see the result when you press Run.',
        starter: '# Define shout() below, then call it\n',
        hint: 'def shout(): then an indented print("HEY!"). Call it with shout() on its own line.',
        solution: 'def shout():\n    print("HEY!")\n\nshout()',
        checks: [
          { type: 'assert', label: 'shout() prints HEY!', code: prints('shout', 'shout()', "'HEY!'") },
          { type: 'source', label: 'Uses def', pattern: 'def\\s+shout\\s*\\(', message: 'Start with: def shout():' },
        ],
      },
      {
        id: '3-1-b', title: 'Reusable banner',
        prompt: 'Define `banner()` so it prints three lines: **=====**, **PIPO**, **=====**. Then call `banner()` **twice** so the banner appears two times.',
        starter: '# Define banner(), then call it twice\n',
        hint: 'One def with three print lines in the body. Then two separate lines: banner() and banner().',
        solution: 'def banner():\n    print("=====")\n    print("PIPO")\n    print("=====")\n\nbanner()\nbanner()',
        checks: [
          { type: 'assert', label: 'banner() prints the three lines', code: prints('banner', 'banner()', "'=====\\nPIPO\\n====='") },
          { type: 'output', label: 'The program shows the banner twice', expected: '=====\nPIPO\n=====\n=====\nPIPO\n=====' },
        ],
      },
    ],
  },
  {
    id: 2, slug: 'parameters', title: 'Parameters and arguments', minutes: 8,
    intro: 'Give a function information to work with, so one function can do many jobs.',
    sections: [
      {
        heading: 'Passing information in',
        body: ['A **parameter** is a variable in the brackets of the `def` line. The value you pass when calling is called an **argument**. Each call can use a different one.'],
        code: 'def greet(name):\n    print("Hello, " + name + "!")\n\ngreet("Sam")\ngreet("Ava")',
        output: 'Hello, Sam!\nHello, Ava!',
      },
      {
        heading: 'More than one parameter',
        body: ['Separate parameters with commas. Arguments are matched to parameters **in order**: the first argument goes to the first parameter, and so on.'],
        code: 'def add(a, b):\n    print(a + b)\n\nadd(2, 3)\nadd(10, 5)',
        output: '5\n15',
      },
      {
        heading: 'Order matters',
        body: ['If you swap the order of arguments, you swap their meaning. Python also checks you passed the right number of arguments.'],
        code: 'def introduce(name, age):\n    print(f"{name} is {age} years old")\n\nintroduce("Pipo", 3)',
        output: 'Pipo is 3 years old',
      },
    ],
    takeaways: ['Parameters are names in the `def` line.', 'Arguments are the values you pass in.', 'They are matched in order.'],
    exercises: [
      {
        id: '3-2-a', title: 'Welcome function',
        prompt: 'Define `welcome(name)` that prints **Welcome, NAME!** For example `welcome(\'Sam\')` prints **Welcome, Sam!**',
        starter: '# Define welcome(name) below\n',
        hint: 'def welcome(name): then print(f"Welcome, {name}!")',
        solution: 'def welcome(name):\n    print(f"Welcome, {name}!")\n\nwelcome("Sam")',
        checks: [
          { type: 'assert', label: "welcome('Sam')", code: prints('welcome', "welcome('Sam')", "'Welcome, Sam!'") },
          { type: 'assert', label: "welcome('Maya')", code: prints('welcome', "welcome('Maya')", "'Welcome, Maya!'") },
        ],
      },
      {
        id: '3-2-b', title: 'Area printer',
        prompt: 'Define `show_area(width, height)` that prints **The area is N**, where N is width times height. `show_area(3, 4)` prints **The area is 12**.',
        starter: '# Define show_area(width, height) below\n',
        hint: 'Two parameters, then print(f"The area is {width * height}").',
        solution: 'def show_area(width, height):\n    print(f"The area is {width * height}")\n\nshow_area(3, 4)',
        checks: [
          { type: 'assert', label: 'show_area(3, 4)', code: prints('show_area', 'show_area(3, 4)', "'The area is 12'") },
          { type: 'assert', label: 'show_area(5, 10)', code: prints('show_area', 'show_area(5, 10)', "'The area is 50'") },
        ],
      },
    ],
  },
  {
    id: 3, slug: 'return-values', title: 'Returning values', minutes: 9,
    intro: 'Make functions hand an answer back so you can use it in the rest of your program.',
    sections: [
      {
        heading: 'Giving a value back',
        body: ['`return` sends a value back to the place where the function was called. You can store it in a variable, print it, or use it in a calculation.'],
        code: 'def double(n):\n    return n * 2\n\nresult = double(21)\nprint(result)',
        output: '42',
      },
      {
        heading: 'return is not print',
        body: ['`print()` only shows text on the screen. `return` hands back a value. A function without a `return` gives back the special value `None`. Compare these two:'],
        code: 'def add_print(a, b):\n    print(a + b)\n\ndef add_return(a, b):\n    return a + b\n\nx = add_print(2, 3)\ny = add_return(2, 3)\nprint(x)\nprint(y)',
        output: '5\nNone\n5',
      },
      {
        heading: 'Using the result',
        body: ['Because a returned value is a normal value, you can use it anywhere: in maths, in `if` conditions, or as an argument to another function.'],
        code: 'def square(n):\n    return n * n\n\nprint(square(3) + square(4))',
        output: '25',
      },
      {
        heading: 'return ends the function',
        body: ['As soon as `return` runs, the function stops. That makes it handy inside an `if`: return early when you already know the answer.'],
        code: 'def check(n):\n    if n > 0:\n        return "positive"\n    return "not positive"\n\nprint(check(5))\nprint(check(-2))',
        output: 'positive\nnot positive',
      },
    ],
    takeaways: ['`return` gives a value back to the caller.', '`print` shows text; it does not give a value back.', 'A function with no `return` gives back `None`.', '`return` stops the function immediately.'],
    exercises: [
      {
        id: '3-3-a', title: 'Square it',
        prompt: 'Define `square(n)` that **returns** n times n. (Returning is different from printing!) `square(4)` should give 16.',
        starter: '# Define square(n) so it RETURNS the answer\n',
        hint: 'def square(n): then return n * n',
        solution: 'def square(n):\n    return n * n',
        checks: [
          { type: 'assert', label: 'square(4) returns 16', code: returns('square', 'square(4)', '16') },
          { type: 'assert', label: 'square(-3) returns 9', code: returns('square', 'square(-3)', '9') },
          { type: 'assert', label: 'square(0) returns 0', code: returns('square', 'square(0)', '0') },
          { type: 'source', label: 'Uses return', pattern: '\\breturn\\b', message: 'Use return to hand the answer back.' },
        ],
      },
      {
        id: '3-3-b', title: 'Even or odd?',
        prompt: 'Define `is_even(n)` that returns **True** when n is even and **False** when it is odd.',
        starter: '# Define is_even(n) below\n',
        hint: 'A comparison already gives True or False: return n % 2 == 0',
        solution: 'def is_even(n):\n    return n % 2 == 0',
        checks: [
          { type: 'assert', label: 'is_even(4) is True', code: returns('is_even', 'is_even(4)', 'True') },
          { type: 'assert', label: 'is_even(7) is False', code: returns('is_even', 'is_even(7)', 'False') },
          { type: 'assert', label: 'is_even(0) is True', code: returns('is_even', 'is_even(0)', 'True') },
        ],
      },
    ],
  },
  {
    id: 4, slug: 'default-and-keyword-arguments', title: 'Default and keyword arguments', minutes: 8,
    intro: 'Make some arguments optional and call functions in a clearer way.',
    sections: [
      {
        heading: 'Default values',
        body: ['Give a parameter a default with `=`. If the caller leaves it out, Python uses the default. If they pass a value, that value wins.'],
        code: 'def greet(name, greeting="Hello"):\n    print(f"{greeting}, {name}!")\n\ngreet("Sam")\ngreet("Ava", "Welcome")',
        output: 'Hello, Sam!\nWelcome, Ava!',
      },
      {
        heading: 'Keyword arguments',
        body: ['You can name the arguments when you call a function. Then the order no longer matters, and the call explains itself.'],
        code: 'def describe(name, age):\n    print(f"{name} is {age}")\n\ndescribe(age=7, name="Pipo")',
        output: 'Pipo is 7',
      },
      {
        heading: 'Defaults go last',
        body: ['Parameters with defaults must come after the ones without. Combine defaults and keywords freely:'],
        code: 'def power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))\nprint(power(2, 10))\nprint(power(exponent=3, base=2))',
        output: '25\n1024\n8',
      },
    ],
    takeaways: ['`param=value` sets a default.', 'Callers can skip arguments that have defaults.', 'Keyword arguments (`name=value`) can be in any order.', 'Put parameters with defaults last.'],
    exercises: [
      {
        id: '3-4-a', title: 'Flexible greeting',
        prompt: 'Define `greet(name, punctuation="!")` that **returns** the text **Hello, NAME** followed by the punctuation. `greet(\'Sam\')` returns **Hello, Sam!** and `greet(\'Sam\', \'?\')` returns **Hello, Sam?**',
        starter: '# Define greet(name, punctuation) with a default\n',
        hint: 'def greet(name, punctuation="!"): return f"Hello, {name}{punctuation}"',
        solution: 'def greet(name, punctuation="!"):\n    return f"Hello, {name}{punctuation}"',
        checks: [
          { type: 'assert', label: "greet('Sam') uses the default", code: returns('greet', "greet('Sam')", "'Hello, Sam!'") },
          { type: 'assert', label: "greet('Sam', '?') uses the given mark", code: returns('greet', "greet('Sam', '?')", "'Hello, Sam?'") },
          { type: 'assert', label: 'Keyword call works', code: returns('greet', "greet(punctuation='.', name='Ava')", "'Hello, Ava.'") },
        ],
      },
      {
        id: '3-4-b', title: 'Price with tax',
        prompt: 'Define `price_with_tax(price, tax_percent=20)` that returns the price plus tax. `price_with_tax(100)` returns **120.0**, and `price_with_tax(50, 10)` returns **55.0**.',
        starter: '# Define price_with_tax(price, tax_percent) with a default tax of 20\n',
        hint: 'return price + price * tax_percent / 100',
        solution: 'def price_with_tax(price, tax_percent=20):\n    return price + price * tax_percent / 100',
        checks: [
          { type: 'assert', label: 'Default tax of 20%', code: returns('price_with_tax', 'price_with_tax(100)', '120.0') },
          { type: 'assert', label: '10% tax', code: returns('price_with_tax', 'price_with_tax(50, 10)', '55.0') },
          { type: 'assert', label: 'Keyword: no tax', code: returns('price_with_tax', 'price_with_tax(80, tax_percent=0)', '80.0') },
        ],
      },
    ],
  },
  {
    id: 5, slug: 'scope', title: 'Scope: where variables live', minutes: 9,
    intro: 'Understand which parts of your program can see which variables.',
    sections: [
      {
        heading: 'Local variables',
        body: [
          'A variable created **inside** a function is **local**. It exists only while the function runs, and the rest of the program cannot see it.',
          'If a function assigns to a name that also exists outside, Python makes a **new local variable** with the same name. The outside one is untouched.',
        ],
        code: 'score = 10\n\ndef change_score():\n    score = 99\n    print(f"Inside: {score}")\n\nchange_score()\nprint(f"Outside: {score}")',
        output: 'Inside: 99\nOutside: 10',
      },
      {
        heading: 'Reading outside variables',
        body: ['A function can **read** a variable from outside without any special words, as long as it does not assign to it.'],
        code: 'tax = 20\n\ndef add_tax(price):\n    return price + price * tax / 100\n\nprint(add_tax(100))',
        output: '120.0',
      },
      {
        heading: 'Parameters are local too',
        body: ['Changing a parameter inside a function does not change the variable you passed in.'],
        code: 'def double(n):\n    n = n * 2\n    return n\n\nx = 5\nprint(double(x))\nprint(x)',
        output: '10\n5',
      },
      {
        heading: 'The global keyword',
        body: ['To **change** an outside variable from inside a function, declare it with `global`. Use this sparingly. Passing values in as parameters and getting answers back with `return` keeps programs easier to understand.'],
        code: 'count = 0\n\ndef add_one():\n    global count\n    count = count + 1\n\nadd_one()\nadd_one()\nprint(count)',
        output: '2',
      },
    ],
    takeaways: ['Variables made inside a function are local.', 'Assigning to a name inside a function creates a new local variable.', 'Use `global name` to change an outside variable.', 'Prefer parameters and `return` over globals.'],
    exercises: [
      {
        id: '3-5-a', title: 'Fix the scoreboard',
        prompt: 'This program should print **2**, but it crashes. The function needs permission to change the outside variable. Fix it with one extra line.',
        starter: 'points = 0\n\ndef add_point():\n    points = points + 1\n\nadd_point()\nadd_point()\nprint(points)',
        hint: 'Add the line  global points  as the first line inside add_point().',
        solution: 'points = 0\n\ndef add_point():\n    global points\n    points = points + 1\n\nadd_point()\nadd_point()\nprint(points)',
        checks: [
          { type: 'output', label: 'Prints 2', expected: '2' },
          { type: 'source', label: 'Uses global points', pattern: 'global\\s+points', message: 'Declare the variable with: global points' },
        ],
      },
      {
        id: '3-5-b', title: 'Triple without changing x',
        prompt: 'Define `triple(n)` that **returns** n times 3. The variable `x` must stay 7. The program should print **21** then **7**.',
        starter: 'x = 7\n# Define triple(n) here, before it is used\n\nprint(triple(x))\nprint(x)',
        hint: 'def triple(n): return n * 3. Do not assign to x inside the function.',
        solution: 'x = 7\n\ndef triple(n):\n    return n * 3\n\nprint(triple(x))\nprint(x)',
        checks: [
          { type: 'output', label: 'Prints 21 then 7', expected: '21\n7' },
          { type: 'source', label: 'Uses def triple', pattern: 'def\\s+triple\\s*\\(', message: 'Define a function called triple.' },
          { type: 'source', label: 'Uses return', pattern: '\\breturn\\b', message: 'Use return to hand the answer back.' },
        ],
      },
    ],
  },
  {
    id: 6, slug: 'functions-calling-functions', title: 'Building with small functions', minutes: 9,
    intro: 'Combine small, simple functions to solve bigger problems.',
    sections: [
      {
        heading: 'Break big jobs into small ones',
        body: ['Functions can call other functions. Write small functions that each do one thing well, then combine them. Each piece is easy to test.'],
        code: 'def square(n):\n    return n * n\n\ndef sum_of_squares(a, b):\n    return square(a) + square(b)\n\nprint(sum_of_squares(3, 4))',
        output: '25',
      },
      {
        heading: 'Calculate in one, show in another',
        body: ['A common pattern: one function **returns** a value, another **prints** it. This keeps the calculation reusable.'],
        code: 'def get_greeting(name):\n    return f"Hello, {name}!"\n\ndef welcome(name):\n    print(get_greeting(name))\n\nwelcome("Pipo")',
        output: 'Hello, Pipo!',
      },
      {
        heading: 'Decisions inside functions',
        body: ['Functions often contain `if` statements. Each `return` ends the function, so later lines only run when earlier ones did not return.'],
        code: 'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    return "C"\n\nprint(grade(95))\nprint(grade(85))\nprint(grade(40))',
        output: 'A\nB\nC',
      },
      {
        heading: 'Explain with a docstring',
        body: ['A string on the first line of a function is a **docstring**. It documents what the function does and does not change how it works.'],
        code: 'def square(n):\n    """Return n multiplied by itself."""\n    return n * n\n\nprint(square(6))',
        output: '36',
      },
    ],
    takeaways: ['Small functions are easier to understand and test.', 'A function can call other functions.', 'Return a value from one function and print it in another.', 'Docstrings explain what a function is for.'],
    exercises: [
      {
        id: '3-6-a', title: 'Temperature helper',
        prompt: 'Define `to_fahrenheit(c)` that returns c × 9 ÷ 5 + 32. Then define `describe_temp(c)` that **uses** to_fahrenheit and returns **Hot** when the Fahrenheit value is 86 or more, otherwise **Not hot**.',
        starter: '# Define to_fahrenheit(c) and describe_temp(c)\n',
        hint: 'describe_temp can start with f = to_fahrenheit(c), then use if f >= 86: return "Hot".',
        solution: 'def to_fahrenheit(c):\n    return c * 9 / 5 + 32\n\ndef describe_temp(c):\n    if to_fahrenheit(c) >= 86:\n        return "Hot"\n    return "Not hot"',
        checks: [
          { type: 'assert', label: 'to_fahrenheit(100) is 212.0', code: returns('to_fahrenheit', 'to_fahrenheit(100)', '212.0') },
          { type: 'assert', label: 'to_fahrenheit(0) is 32.0', code: returns('to_fahrenheit', 'to_fahrenheit(0)', '32.0') },
          { type: 'assert', label: '40 degrees is Hot', code: returns('describe_temp', 'describe_temp(40)', "'Hot'") },
          { type: 'assert', label: '30 degrees (86 F) is Hot', code: returns('describe_temp', 'describe_temp(30)', "'Hot'") },
          { type: 'assert', label: '10 degrees is Not hot', code: returns('describe_temp', 'describe_temp(10)', "'Not hot'") },
          { type: 'source', label: 'describe_temp uses to_fahrenheit', pattern: 'def\\s+describe_temp[\\s\\S]*to_fahrenheit\\s*\\(', message: 'Call to_fahrenheit() inside describe_temp.' },
        ],
      },
      {
        id: '3-6-b', title: 'Biggest of three',
        prompt: 'Define `larger(a, b)` that returns the bigger of two numbers. Then define `biggest(a, b, c)` that returns the biggest of three by **using larger** (without the built-in max).',
        starter: '# Define larger(a, b) and biggest(a, b, c)\n',
        hint: 'biggest can be: return larger(larger(a, b), c)',
        solution: 'def larger(a, b):\n    if a > b:\n        return a\n    return b\n\ndef biggest(a, b, c):\n    return larger(larger(a, b), c)',
        checks: [
          { type: 'assert', label: 'larger(3, 8) is 8', code: returns('larger', 'larger(3, 8)', '8') },
          { type: 'assert', label: 'biggest(1, 5, 3) is 5', code: returns('biggest', 'biggest(1, 5, 3)', '5') },
          { type: 'assert', label: 'biggest(9, 2, 4) is 9', code: returns('biggest', 'biggest(9, 2, 4)', '9') },
          { type: 'assert', label: 'biggest(-1, -5, -3) is -1', code: returns('biggest', 'biggest(-1, -5, -3)', '-1') },
          { type: 'source', label: 'biggest uses larger', pattern: 'def\\s+biggest[\\s\\S]*larger\\s*\\(', message: 'Call larger() inside biggest().' },
        ],
      },
    ],
  },
  {
    id: 7, slug: 'lambda-and-built-ins', title: 'Lambda and built-in helpers', minutes: 8,
    intro: 'Write tiny one-line functions and pass functions around like values.',
    sections: [
      {
        heading: 'Built-in helpers',
        body: ['Python comes with many ready-made functions. A few useful ones: `abs()` (distance from zero), `max()` and `min()` (biggest and smallest), and `round()`.'],
        code: 'print(abs(-7))\nprint(max(3, 9, 4))\nprint(min(3, 9, 4))\nprint(round(3.14159, 2))',
        output: '7\n9\n3\n3.14',
      },
      {
        heading: 'Tiny functions with lambda',
        body: ['A **lambda** is a quick, nameless one-line function. The shape is `lambda parameters: result`. The result is returned automatically, so there is no `return` keyword.'],
        code: 'square = lambda n: n * n\nprint(square(5))',
        output: '25',
      },
      {
        heading: 'Lambda with two parameters',
        body: ['Separate parameters with a comma, just like `def`. Use lambda only for very short functions; use `def` for anything longer or anything that needs several lines.'],
        code: 'add = lambda a, b: a + b\nprint(add(2, 3))',
        output: '5',
      },
      {
        heading: 'Functions are values',
        body: ['A function is a value like any other, so you can pass it to another function. This idea is used everywhere in Python, and you will need it later for sorting and filtering data.'],
        code: 'def apply_twice(func, value):\n    return func(func(value))\n\ndouble = lambda n: n * 2\nprint(apply_twice(double, 5))',
        output: '20',
      },
    ],
    takeaways: ['`abs`, `max`, `min` and `round` are built in.', '`lambda x: expression` is a one-line function.', 'Functions can be passed as arguments.', 'Use `def` when the logic is more than one line.'],
    exercises: [
      {
        id: '3-7-a', title: 'Cube with lambda',
        prompt: 'Create a variable `cube` that holds a **lambda** which returns its input multiplied by itself three times. `cube(3)` should give 27.',
        starter: '# Make cube using lambda\n',
        hint: 'cube = lambda n: n * n * n',
        solution: 'cube = lambda n: n * n * n',
        checks: [
          { type: 'assert', label: 'cube(3) is 27', code: returns('cube', 'cube(3)', '27') },
          { type: 'assert', label: 'cube(-2) is -8', code: returns('cube', 'cube(-2)', '-8') },
          { type: 'source', label: 'Uses lambda', pattern: '\\blambda\\b', message: 'Create the function with the lambda keyword.' },
        ],
      },
      {
        id: '3-7-b', title: 'Apply many times',
        prompt: 'Define `apply_n_times(func, value, times)` that calls `func` on the value, then on the result, and so on, **times** times, and returns the final value. With `times` of 0 it returns the value unchanged.',
        starter: '# Define apply_n_times(func, value, times)\n',
        hint: 'Loop with for i in range(times): and inside it set value = func(value). Return value after the loop.',
        solution: 'def apply_n_times(func, value, times):\n    for i in range(times):\n        value = func(value)\n    return value',
        checks: [
          { type: 'assert', label: 'Add 1 five times to 0', code: returns('apply_n_times', 'apply_n_times(lambda n: n + 1, 0, 5)', '5') },
          { type: 'assert', label: 'Double 1 four times', code: returns('apply_n_times', 'apply_n_times(lambda n: n * 2, 1, 4)', '16') },
          { type: 'assert', label: 'Zero times returns the value', code: returns('apply_n_times', 'apply_n_times(lambda n: n * 100, 7, 0)', '7') },
        ],
      },
    ],
  },
  {
    id: 8, slug: 'mini-project', title: 'Mini project: build a toolkit', minutes: 14,
    intro: 'Use everything from this world to write three useful functions.',
    sections: [
      {
        heading: 'Loops, decisions and functions together',
        body: ['Good functions do one job, take parameters, and **return** a result. This one counts vowels. Notice how it combines a loop, an `if` and a running total.'],
        code: 'def count_vowels(word):\n    count = 0\n    for letter in word:\n        if letter in "aeiou":\n            count = count + 1\n    return count\n\nprint(count_vowels("education"))\nprint(count_vowels("rhythm"))',
        output: '5\n0',
      },
      {
        heading: 'Test with several inputs',
        body: ['Do not trust a function until you have tried several inputs, including awkward ones like 0, negative numbers or an empty case.'],
        code: 'def double(n):\n    return n * 2\n\nprint(double(0))\nprint(double(-4))\nprint(double(2.5))',
        output: '0\n-8\n5.0',
      },
      {
        heading: 'Your turn',
        body: ['Three small tools to build: a prime-number checker, a FizzBuzz helper and a password-strength checker. Each one **returns** its answer. Plan the steps first, then write the code, and use Run to try your own examples.'],
      },
    ],
    takeaways: ['One function, one job.', 'Return answers instead of printing them.', 'Test with ordinary and awkward inputs.', 'Combine loops, decisions and functions.'],
    exercises: [
      {
        id: '3-8-a', title: 'Prime checker',
        prompt: 'Define `is_prime(n)` that returns **True** if n is a prime number (only divisible by 1 and itself) and **False** otherwise. Numbers below 2 are not prime.',
        starter: '# Define is_prime(n)\n',
        hint: 'Return False if n < 2. Then loop i from 2 up to n - 1; if n % i == 0 return False. After the loop return True.',
        solution: 'def is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True',
        checks: [
          { type: 'assert', label: 'is_prime(2) is True', code: returns('is_prime', 'is_prime(2)', 'True') },
          { type: 'assert', label: 'is_prime(17) is True', code: returns('is_prime', 'is_prime(17)', 'True') },
          { type: 'assert', label: 'is_prime(15) is False', code: returns('is_prime', 'is_prime(15)', 'False') },
          { type: 'assert', label: 'is_prime(1) is False', code: returns('is_prime', 'is_prime(1)', 'False') },
          { type: 'assert', label: 'is_prime(0) is False', code: returns('is_prime', 'is_prime(0)', 'False') },
        ],
      },
      {
        id: '3-8-b', title: 'FizzBuzz helper',
        prompt: 'Define `fizzbuzz(n)` that returns **FizzBuzz** if n is a multiple of 3 and 5, **Fizz** if a multiple of 3, **Buzz** if a multiple of 5, otherwise the number as text (for example **7**).',
        starter: '# Define fizzbuzz(n)\n',
        hint: 'Check the multiple of both first. For the fallback use str(n).',
        solution: 'def fizzbuzz(n):\n    if n % 3 == 0 and n % 5 == 0:\n        return "FizzBuzz"\n    elif n % 3 == 0:\n        return "Fizz"\n    elif n % 5 == 0:\n        return "Buzz"\n    return str(n)',
        checks: [
          { type: 'assert', label: 'fizzbuzz(3) is Fizz', code: returns('fizzbuzz', 'fizzbuzz(3)', "'Fizz'") },
          { type: 'assert', label: 'fizzbuzz(5) is Buzz', code: returns('fizzbuzz', 'fizzbuzz(5)', "'Buzz'") },
          { type: 'assert', label: 'fizzbuzz(15) is FizzBuzz', code: returns('fizzbuzz', 'fizzbuzz(15)', "'FizzBuzz'") },
          { type: 'assert', label: "fizzbuzz(7) is '7'", code: returns('fizzbuzz', 'fizzbuzz(7)', "'7'") },
        ],
      },
      {
        id: '3-8-c', title: 'Password strength',
        prompt: 'Define `password_strength(password)` that returns **weak** if it has fewer than 8 characters, **strong** if it has 8 or more characters and contains at least one digit, otherwise **ok**.',
        starter: '# Define password_strength(password)\n',
        hint: 'Return "weak" first if len(password) < 8. Then loop over the characters and return "strong" when one is in "0123456789". After the loop return "ok".',
        solution: 'def password_strength(password):\n    if len(password) < 8:\n        return "weak"\n    for char in password:\n        if char in "0123456789":\n            return "strong"\n    return "ok"',
        checks: [
          { type: 'assert', label: "'abc' is weak", code: returns('password_strength', "password_strength('abc')", "'weak'") },
          { type: 'assert', label: "'abcdefgh' is ok", code: returns('password_strength', "password_strength('abcdefgh')", "'ok'") },
          { type: 'assert', label: "'abcdefg1' is strong", code: returns('password_strength', "password_strength('abcdefg1')", "'strong'") },
          { type: 'assert', label: "'12345678' is strong", code: returns('password_strength', "password_strength('12345678')", "'strong'") },
          { type: 'assert', label: "'1234567' is weak (too short)", code: returns('password_strength', "password_strength('1234567')", "'weak'") },
        ],
      },
    ],
  },
]
