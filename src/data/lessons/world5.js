// World 5: Bug Basin – Files, Errors and Modules (8 lessons, 17 exercises)
// Run `npm run verify:lessons` after editing: it executes every example and every solution in real Python.
//
// Files live in a private scratch folder in the browser. Every run (and every check) starts with an empty folder.
// Exercise options:  sampleFiles: { 'name.txt': 'text' }  -> available for Run AND for every check.
// Check option:      files: { 'name.txt': 'text' }        -> extra or overriding files for that one check.
import { defined, raises, returns } from './helpers.js'

// py`...` keeps backslashes as written, so Python's "\n" can be typed naturally
const py = (strings, ...values) => String.raw(strings, ...values).replace(/^\n|\n$/g, '')

// After running `setup`, the file must contain exactly `expected` (a Python literal)
const fileIs = (name, setup, filename, expected) =>
  [defined(name), setup, `_t = open('${filename}').read()`, `assert _t == ${expected}, "${filename} should contain " + repr(${expected}) + " but contains " + repr(_t)`].join('\n')

export const world5Lessons = [
  {
    id: 1, slug: 'reading-files', title: 'Reading files', minutes: 9,
    intro: 'Programs forget everything when they stop. Files let them remember.',
    sections: [
      {
        heading: 'Opening and reading',
        body: [
          'A **file** is data saved on a disk. `open(name)` opens it and `read()` gives you all of its text. Wrap it in a `with` block, which closes the file for you when the block ends. Always use `with`.',
          'In this course your files live in a private scratch folder inside the browser. It starts empty every time you run your code, so examples first create the file they need.',
        ],
        code: py`
with open("notes.txt", "w") as f:
    f.write("Hello\nWorld\n")

with open("notes.txt") as f:
    text = f.read()
print(text)
`,
        output: 'Hello\nWorld',
      },
      {
        heading: 'Line by line',
        body: ['Looping over a file gives you one line at a time. Each line still ends with a newline character, so call `strip()` to remove it.'],
        code: py`
with open("scores.txt", "w") as f:
    f.write("Sam,10\nAva,14\n")

with open("scores.txt") as f:
    for line in f:
        print(line.strip())
`,
        output: 'Sam,10\nAva,14',
      },
      {
        heading: 'All the lines as a list',
        body: ['`read().splitlines()` splits the text into a list of lines, without the newline characters.'],
        code: py`
with open("names.txt", "w") as f:
    f.write("Sam\nAva\nLeo\n")

with open("names.txt") as f:
    names = f.read().splitlines()
print(names)
print(len(names))
`,
        output: "['Sam', 'Ava', 'Leo']\n3",
      },
    ],
    takeaways: ['`with open(name) as f:` opens and closes a file safely.', '`f.read()` gives all the text.', 'Looping over `f` gives one line at a time.', '`strip()` removes the newline at the end of a line.'],
    exercises: [
      {
        id: '5-1-a', title: 'Count the lines',
        prompt: 'Define `count_lines(filename)` that returns how many lines a text file has. Press Run to try it on the sample file `story.txt`.',
        sampleFiles: { 'story.txt': 'once upon\na time\nthere was Pipo\n' },
        starter: '# Define count_lines(filename), then try it:\n# print(count_lines("story.txt"))\n',
        hint: 'Open the file with with open(filename) as f:, then len(f.read().splitlines()).',
        solution: 'def count_lines(filename):\n    with open(filename) as f:\n        return len(f.read().splitlines())\n\nprint(count_lines("story.txt"))',
        checks: [
          { type: 'assert', label: 'Three lines', files: { 'a.txt': 'one\ntwo\nthree\n' }, code: returns('count_lines', "count_lines('a.txt')", '3') },
          { type: 'assert', label: 'No trailing newline still counts', files: { 'b.txt': 'x\ny' }, code: returns('count_lines', "count_lines('b.txt')", '2') },
          { type: 'assert', label: 'Empty file has 0 lines', files: { 'c.txt': '' }, code: returns('count_lines', "count_lines('c.txt')", '0') },
        ],
      },
      {
        id: '5-1-b', title: 'Longest line',
        prompt: 'Define `longest_line(filename)` that returns the longest line of a text file, **without** the newline. If two lines tie, return the first one. An empty file gives an empty string.',
        sampleFiles: { 'poem.txt': 'roses are red\nviolets are blue\nsugar is sweet\n' },
        starter: '# Define longest_line(filename)\n',
        hint: 'Start with best = "". Loop over the lines, strip each one, and replace best when a line is longer than it.',
        solution: 'def longest_line(filename):\n    best = ""\n    with open(filename) as f:\n        for line in f:\n            line = line.strip()\n            if len(line) > len(best):\n                best = line\n    return best',
        checks: [
          { type: 'assert', label: 'Finds the longest line', files: { 'w.txt': 'hi\nhello\nhey\n' }, code: returns('longest_line', "longest_line('w.txt')", "'hello'") },
          { type: 'assert', label: 'A tie returns the first', files: { 't.txt': 'aa\nbb\n' }, code: returns('longest_line', "longest_line('t.txt')", "'aa'") },
          { type: 'assert', label: 'Empty file gives an empty string', files: { 'e.txt': '' }, code: returns('longest_line', "longest_line('e.txt')", "''") },
        ],
      },
    ],
  },
  {
    id: 2, slug: 'writing-files', title: 'Writing and appending', minutes: 8,
    intro: 'Save your results so they are still there tomorrow.',
    sections: [
      {
        heading: 'Writing a file',
        body: ['Open a file with mode `"w"` to write. If the file already exists it is **replaced**, so be careful. `write()` adds exactly the text you give it, so add `"\\n"` yourself for a new line.'],
        code: py`
with open("greeting.txt", "w") as f:
    f.write("Hi there\n")

with open("greeting.txt") as f:
    print(f.read())
`,
        output: 'Hi there',
      },
      {
        heading: 'Appending',
        body: ['Mode `"a"` **appends**: it keeps what is already in the file and adds your text at the end. Use it for logs and growing lists.'],
        code: py`
with open("log.txt", "w") as f:
    f.write("start\n")

with open("log.txt", "a") as f:
    f.write("next\n")

with open("log.txt") as f:
    print(f.read())
`,
        output: 'start\nnext',
      },
      {
        heading: 'write() only takes text',
        body: ['`write()` needs a string. Turn numbers into text with `str()`, or build the line with an f-string.'],
        code: py`
with open("n.txt", "w") as f:
    f.write(str(42) + "\n")
    f.write(f"score={10}\n")

with open("n.txt") as f:
    print(f.read().splitlines())
`,
        output: "['42', 'score=10']",
      },
    ],
    takeaways: ['`"w"` replaces a file, `"a"` adds to the end, and the default `"r"` reads.', '`write()` adds no newline for you.', '`write()` needs text, so use `str()` for numbers.'],
    exercises: [
      {
        id: '5-2-a', title: 'Save a list',
        prompt: 'Define `save_list(filename, items)` that writes every item of a list of text to the file, **one per line**. For `["a", "b"]` the file contains `a`, then a new line, then `b`, then a new line.',
        starter: '# Define save_list(filename, items)\n',
        hint: 'Open with "w", loop over the items, and write(item + "\\n") for each one.',
        solution: 'def save_list(filename, items):\n    with open(filename, "w") as f:\n        for item in items:\n            f.write(item + "\\n")',
        checks: [
          { type: 'assert', label: 'Three items', code: fileIs('save_list', "save_list('o.txt', ['a', 'b', 'c'])", 'o.txt', "'a\\nb\\nc\\n'") },
          { type: 'assert', label: 'One item', code: fileIs('save_list', "save_list('o.txt', ['solo'])", 'o.txt', "'solo\\n'") },
          { type: 'assert', label: 'An empty list makes an empty file', code: fileIs('save_list', "save_list('o.txt', [])", 'o.txt', "''") },
        ],
      },
      {
        id: '5-2-b', title: 'Add a score',
        prompt: 'Define `add_score(filename, name, score)` that **appends** a line like `Ava,14` to the file. Existing lines must be kept, and the file is created if it does not exist yet.',
        sampleFiles: { 'scores.txt': 'Sam,10\n' },
        starter: '# Define add_score(filename, name, score)\n',
        hint: 'Open with mode "a" and write(f"{name},{score}\\n").',
        solution: 'def add_score(filename, name, score):\n    with open(filename, "a") as f:\n        f.write(f"{name},{score}\\n")',
        checks: [
          { type: 'assert', label: 'Keeps the old line and adds a new one', files: { 't.txt': 'Sam,10\n' }, code: fileIs('add_score', "add_score('t.txt', 'Ava', 14)", 't.txt', "'Sam,10\\nAva,14\\n'") },
          { type: 'assert', label: 'Creates a missing file', code: fileIs('add_score', "add_score('new.txt', 'Leo', 7)", 'new.txt', "'Leo,7\\n'") },
          { type: 'assert', label: 'Two calls add two lines', code: fileIs('add_score', "add_score('x.txt', 'A', 1)\nadd_score('x.txt', 'B', 2)", 'x.txt', "'A,1\\nB,2\\n'") },
        ],
      },
    ],
  },
  {
    id: 3, slug: 'data-in-files', title: 'Turning file text into data', minutes: 9,
    intro: 'Split lines into pieces and build dictionaries from them.',
    sections: [
      {
        heading: 'Splitting a line',
        body: ['Many files store one record per line, with the parts separated by commas. `split(",")` cuts a line into a list, and unpacking gives each part a name. Convert numbers with `int()`.'],
        code: py`
with open("scores.txt", "w") as f:
    f.write("Sam,10\nAva,14\nLeo,7\n")

total = 0
with open("scores.txt") as f:
    for line in f:
        name, score = line.strip().split(",")
        total = total + int(score)
print(total)
`,
        output: '31',
      },
      {
        heading: 'Building a dictionary from a file',
        body: ['Read each line, split it, and store the parts in a dictionary. Now you can look up anyone by name.'],
        code: py`
with open("scores.txt", "w") as f:
    f.write("Sam,10\nAva,14\n")

scores = {}
with open("scores.txt") as f:
    for line in f:
        name, score = line.strip().split(",")
        scores[name] = int(score)
print(scores)
print(scores["Ava"])
`,
        output: "{'Sam': 10, 'Ava': 14}\n14",
      },
      {
        heading: 'Saving a dictionary back',
        body: ['Go the other way with `items()`. Build each line with an f-string and write it out.'],
        code: py`
scores = {"Sam": 10, "Ava": 14}
with open("saved.txt", "w") as f:
    for name, score in scores.items():
        f.write(f"{name},{score}\n")

with open("saved.txt") as f:
    print(f.read().splitlines())
`,
        output: "['Sam,10', 'Ava,14']",
      },
    ],
    takeaways: ['`line.strip().split(",")` turns a line into pieces.', 'Convert numbers with `int()` or `float()`.', 'Dictionaries are a natural fit for name and value files.'],
    exercises: [
      {
        id: '5-3-a', title: 'Load the scores',
        prompt: 'Define `load_scores(filename)` that reads a file where every line looks like `Sam,10` and returns a dictionary of names to **integer** scores.',
        sampleFiles: { 'scores.txt': 'Sam,10\nAva,14\nLeo,7\n' },
        starter: '# Define load_scores(filename)\n',
        hint: 'Start with scores = {}. For each line: name, score = line.strip().split(","), then scores[name] = int(score).',
        solution: 'def load_scores(filename):\n    scores = {}\n    with open(filename) as f:\n        for line in f:\n            name, score = line.strip().split(",")\n            scores[name] = int(score)\n    return scores',
        checks: [
          { type: 'assert', label: 'Two players', files: { 's.txt': 'Sam,10\nAva,14\n' }, code: returns('load_scores', "load_scores('s.txt')", "{'Sam': 10, 'Ava': 14}") },
          { type: 'assert', label: 'Scores are numbers, not text', files: { 's.txt': 'Leo,7\n' }, code: returns('load_scores', "load_scores('s.txt')", "{'Leo': 7}") },
          { type: 'assert', label: 'Empty file gives {}', files: { 'e.txt': '' }, code: returns('load_scores', "load_scores('e.txt')", '{}') },
        ],
      },
      {
        id: '5-3-b', title: 'Total per player',
        prompt: 'Define `total_by_name(filename)`. The same name can appear on several lines. Return a dictionary with each name and the **sum** of all their scores.',
        sampleFiles: { 'rounds.txt': 'Sam,10\nAva,4\nSam,5\n' },
        starter: '# Define total_by_name(filename)\n',
        hint: 'totals[name] = totals.get(name, 0) + int(score)',
        solution: 'def total_by_name(filename):\n    totals = {}\n    with open(filename) as f:\n        for line in f:\n            name, score = line.strip().split(",")\n            totals[name] = totals.get(name, 0) + int(score)\n    return totals',
        checks: [
          { type: 'assert', label: 'Adds repeated names', files: { 'r.txt': 'Sam,10\nAva,4\nSam,5\n' }, code: returns('total_by_name', "total_by_name('r.txt')", "{'Sam': 15, 'Ava': 4}") },
          { type: 'assert', label: 'One line', files: { 'r.txt': 'Leo,7\n' }, code: returns('total_by_name', "total_by_name('r.txt')", "{'Leo': 7}") },
          { type: 'assert', label: 'Same name three times', files: { 'r.txt': 'A,1\nA,2\nA,3\n' }, code: returns('total_by_name', "total_by_name('r.txt')", "{'A': 6}") },
        ],
      },
    ],
  },
  {
    id: 4, slug: 'exceptions', title: 'Errors and try / except', minutes: 9,
    intro: 'Things go wrong. Learn to expect it and keep your program running.',
    sections: [
      {
        heading: 'Errors are normal',
        body: [
          'When something goes wrong, Python **raises an exception** and the program stops. Common ones: `ValueError` (right type, bad value, like `int("abc")`), `TypeError` (wrong type), `ZeroDivisionError`, `IndexError` (bad list position), `KeyError` (missing dictionary key) and `FileNotFoundError`.',
          'Put risky code in a `try` block and say what to do in an `except` block. If an error happens, Python jumps to `except` and carries on afterwards.',
        ],
        code: py`
try:
    number = int("abc")
    print("converted")
except ValueError:
    print("That is not a number")
print("Program continues")
`,
        output: 'That is not a number\nProgram continues',
      },
      {
        heading: 'Catch the error you expect',
        body: ['Name the exact exception you expect. Catching everything hides real bugs.'],
        code: py`
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return 0

print(safe_divide(10, 2))
print(safe_divide(1, 0))
`,
        output: '5.0\n0',
      },
      {
        heading: 'Which error was it?',
        body: ['Add `as e` to get the exception object. `type(e).__name__` is the error name.'],
        code: py`
for text in ["12", "twelve", ""]:
    try:
        print(int(text) * 2)
    except ValueError as e:
        print("Problem:", type(e).__name__)
`,
        output: '24\nProblem: ValueError\nProblem: ValueError',
      },
      {
        heading: 'else and finally',
        body: ['`else` runs only when **no** error happened. `finally` runs **always**, which makes it handy for tidying up.'],
        code: py`
try:
    value = int("42")
except ValueError:
    print("bad")
else:
    print("ok", value)
finally:
    print("done")
`,
        output: 'ok 42\ndone',
      },
    ],
    takeaways: ['`try` holds code that might fail; `except` handles the failure.', 'Catch specific exceptions like `ValueError`.', '`else` runs when nothing went wrong; `finally` always runs.'],
    exercises: [
      {
        id: '5-4-a', title: 'Safe conversion',
        prompt: 'Define `to_int(text)` that returns the text as an integer, or **None** if it cannot be converted. Use `try` and `except`.',
        starter: '# Define to_int(text)\n',
        hint: 'try: return int(text)  then  except ValueError: return None',
        solution: 'def to_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None',
        checks: [
          { type: 'assert', label: "to_int('42') is 42", code: returns('to_int', "to_int('42')", '42') },
          { type: 'assert', label: "to_int('-7') is -7", code: returns('to_int', "to_int('-7')", '-7') },
          { type: 'assert', label: "to_int('abc') is None", code: returns('to_int', "to_int('abc')", 'None') },
          { type: 'assert', label: "to_int('3.5') is None", code: returns('to_int', "to_int('3.5')", 'None') },
          { type: 'assert', label: "to_int('') is None", code: returns('to_int', "to_int('')", 'None') },
          { type: 'source', label: 'Uses try and except', pattern: 'try\\s*:[\\s\\S]*except', message: 'Use try and except.' },
        ],
      },
      {
        id: '5-4-b', title: 'Safe lookup',
        prompt: 'Define `safe_get(items, index)` that returns `items[index]`, or **None** when the index is out of range. Use `try` and `except`.',
        starter: '# Define safe_get(items, index)\n',
        hint: 'A bad list position raises IndexError.',
        solution: 'def safe_get(items, index):\n    try:\n        return items[index]\n    except IndexError:\n        return None',
        checks: [
          { type: 'assert', label: 'A valid index', code: returns('safe_get', 'safe_get([10, 20, 30], 1)', '20') },
          { type: 'assert', label: 'A negative index works', code: returns('safe_get', 'safe_get([1, 2, 3], -1)', '3') },
          { type: 'assert', label: 'Too big gives None', code: returns('safe_get', 'safe_get([1], 5)', 'None') },
          { type: 'assert', label: 'Empty list gives None', code: returns('safe_get', 'safe_get([], 0)', 'None') },
          { type: 'source', label: 'Uses try and except', pattern: 'try\\s*:[\\s\\S]*except', message: 'Use try and except.' },
        ],
      },
    ],
  },
  {
    id: 5, slug: 'raising-and-file-errors', title: 'File errors and raising your own', minutes: 9,
    intro: 'Handle missing files, and stop bad data at the door.',
    sections: [
      {
        heading: 'A file that is not there',
        body: ['Opening a file that does not exist raises `FileNotFoundError`. Catch it to give a friendly answer instead of crashing.'],
        code: py`
try:
    with open("missing.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("File not found")
`,
        output: 'File not found',
      },
      {
        heading: 'Raising your own errors',
        body: ['Use `raise` to signal a problem yourself, for example when a function receives a value that makes no sense. The message explains what went wrong.'],
        code: py`
def set_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age

try:
    set_age(-5)
except ValueError as e:
    print(e)
`,
        output: 'age cannot be negative',
      },
      {
        heading: 'Several kinds of error',
        body: ['Use one `except` per kind of problem, each with its own answer. Python picks the first one that matches.'],
        code: py`
def convert(text):
    try:
        return 10 / int(text)
    except ValueError:
        return "not a number"
    except ZeroDivisionError:
        return "cannot divide by zero"

print(convert("5"))
print(convert("abc"))
print(convert("0"))
`,
        output: '2.0\nnot a number\ncannot divide by zero',
      },
      {
        heading: 'Check first, or catch the error?',
        body: ['Sometimes an `if` is clearer. For things you cannot check ahead of time, such as a file that might vanish or text a person typed, catching the exception is the right tool. Python programmers often say: it is easier to ask forgiveness than permission.'],
      },
    ],
    takeaways: ['`FileNotFoundError` means the file is missing.', '`raise ValueError("message")` signals a problem.', 'Use separate `except` blocks for different errors.'],
    exercises: [
      {
        id: '5-5-a', title: 'Read or use a default',
        prompt: 'Define `read_or_default(filename, default)` that returns the **text** of the file, or `default` if the file does not exist.',
        sampleFiles: { 'hello.txt': 'hello' },
        starter: '# Define read_or_default(filename, default)\n',
        hint: 'Put the with open(...) block inside try, and return default in except FileNotFoundError.',
        solution: 'def read_or_default(filename, default):\n    try:\n        with open(filename) as f:\n            return f.read()\n    except FileNotFoundError:\n        return default',
        checks: [
          { type: 'assert', label: 'Returns the file text', files: { 'a.txt': 'hello' }, code: returns('read_or_default', "read_or_default('a.txt', 'none')", "'hello'") },
          { type: 'assert', label: 'Missing file gives the default', code: returns('read_or_default', "read_or_default('nope.txt', 'none')", "'none'") },
          { type: 'assert', label: 'An empty file is still a file', files: { 'e.txt': '' }, code: returns('read_or_default', "read_or_default('e.txt', 'none')", "''") },
        ],
      },
      {
        id: '5-5-b', title: 'Validate an age',
        prompt: 'Define `validate_age(age)` that returns the age when it is between 0 and 130 (both included). Otherwise it must **raise a ValueError**.',
        starter: '# Define validate_age(age)\n',
        hint: 'if age < 0 or age > 130: raise ValueError("...")  Otherwise return age.',
        solution: 'def validate_age(age):\n    if age < 0 or age > 130:\n        raise ValueError("age must be between 0 and 130")\n    return age',
        checks: [
          { type: 'assert', label: 'A normal age is returned', code: returns('validate_age', 'validate_age(20)', '20') },
          { type: 'assert', label: '0 is allowed', code: returns('validate_age', 'validate_age(0)', '0') },
          { type: 'assert', label: '130 is allowed', code: returns('validate_age', 'validate_age(130)', '130') },
          { type: 'assert', label: '-1 raises ValueError', code: raises('validate_age', 'validate_age(-1)', 'ValueError') },
          { type: 'assert', label: '131 raises ValueError', code: raises('validate_age', 'validate_age(131)', 'ValueError') },
        ],
      },
    ],
  },
  {
    id: 6, slug: 'modules', title: 'Modules and the standard library', minutes: 10,
    intro: 'Python comes with a toolbox of ready-made code. Learn to import it.',
    sections: [
      {
        heading: 'Importing a module',
        body: ['A **module** is a file of ready-made code. `import math` makes everything in it available, and you use it as `math.something`.'],
        code: py`
import math

print(math.sqrt(16))
print(math.pi)
print(math.floor(3.7), math.ceil(3.2))
`,
        output: '4.0\n3.141592653589793\n3 4',
      },
      {
        heading: 'from, and as',
        body: ['`from math import sqrt` lets you write `sqrt` without the `math.` prefix. `import math as m` gives the module a shorter name.'],
        code: py`
from math import sqrt
import math as m

print(sqrt(25))
print(m.factorial(5))
`,
        output: '5.0\n120',
      },
      {
        heading: 'Randomness',
        body: ['The `random` module picks random numbers and items. `random.seed(...)` makes the sequence repeatable, which is useful for testing. A loop variable you never use is traditionally called `_`.'],
        code: py`
import random

random.seed(42)
rolls = [random.randint(1, 6) for _ in range(5)]
print(min(rolls) >= 1 and max(rolls) <= 6)
print(random.choice(["a", "b", "c"]) in ["a", "b", "c"])
`,
        output: 'True\nTrue',
      },
      {
        heading: 'Dates',
        body: ['The `datetime` module understands calendars. Subtracting two dates gives a difference whose `.days` is a number, `weekday()` gives 0 for Monday up to 6 for Sunday, and `strftime()` formats a date as text.'],
        code: py`
import datetime

christmas = datetime.date(2026, 12, 25)
new_year = datetime.date(2027, 1, 1)
print((new_year - christmas).days)
print(christmas.weekday())
print(christmas.strftime("%d/%m/%Y"))
`,
        output: '7\n4\n25/12/2026',
      },
      {
        heading: 'Third-party packages and pip',
        body: [
          'Everything above ships with Python and is called the **standard library**. There are also hundreds of thousands of **third-party packages**, such as `requests` for web calls or `pandas` for data. You install them with a tool called `pip`, for example `pip install requests`, in a terminal on your own computer.',
          'This website cannot install packages inside the browser, so there is no exercise for it here. When you set up Python on your own machine, use a **virtual environment** for each project so packages do not clash.',
        ],
      },
    ],
    takeaways: ['`import module` then `module.name`.', '`from module import name` skips the prefix.', '`math`, `random` and `datetime` are in the standard library.', 'Third-party packages are installed with `pip` on your own computer.'],
    exercises: [
      {
        id: '5-6-a', title: 'Hypotenuse',
        prompt: 'Import the `math` module and define `hypotenuse(a, b)` that returns the length of the long side of a right-angled triangle: the square root of a² + b².',
        starter: '# Import math and define hypotenuse(a, b)\n',
        hint: 'import math, then return math.sqrt(a * a + b * b)',
        solution: 'import math\n\ndef hypotenuse(a, b):\n    return math.sqrt(a * a + b * b)',
        checks: [
          { type: 'assert', label: 'hypotenuse(3, 4) is 5.0', code: returns('hypotenuse', 'hypotenuse(3, 4)', '5.0') },
          { type: 'assert', label: 'hypotenuse(5, 12) is 13.0', code: returns('hypotenuse', 'hypotenuse(5, 12)', '13.0') },
          { type: 'assert', label: 'hypotenuse(1, 1) is about 1.4142', code: returns('hypotenuse', 'round(hypotenuse(1, 1), 4)', '1.4142') },
          { type: 'source', label: 'Imports math', pattern: 'import\\s+math|from\\s+math\\s+import', message: 'Import the math module.' },
        ],
      },
      {
        id: '5-6-b', title: 'Name the weekday',
        prompt: 'Import `datetime` and define `weekday_name(year, month, day)` that returns the name of the weekday, such as **Friday**. (Tip: a date has a `strftime("%A")` method.)',
        starter: '# Import datetime and define weekday_name(year, month, day)\n',
        hint: 'datetime.date(year, month, day).strftime("%A")',
        solution: 'import datetime\n\ndef weekday_name(year, month, day):\n    return datetime.date(year, month, day).strftime("%A")',
        checks: [
          { type: 'assert', label: '25 December 2026 is a Friday', code: returns('weekday_name', 'weekday_name(2026, 12, 25)', "'Friday'") },
          { type: 'assert', label: '1 January 2000 is a Saturday', code: returns('weekday_name', 'weekday_name(2000, 1, 1)', "'Saturday'") },
          { type: 'assert', label: '29 February 2024 is a Thursday', code: returns('weekday_name', 'weekday_name(2024, 2, 29)', "'Thursday'") },
          { type: 'source', label: 'Imports datetime', pattern: 'import\\s+datetime|from\\s+datetime\\s+import', message: 'Import the datetime module.' },
        ],
      },
    ],
  },
  {
    id: 7, slug: 'json', title: 'JSON: saving real data', minutes: 10,
    intro: 'The format almost every program uses to store and share data.',
    sections: [
      {
        heading: 'What JSON looks like',
        body: ['**JSON** is a text format that looks like Python dictionaries and lists. `json.dumps()` turns Python data into JSON text and `json.loads()` turns it back.'],
        code: py`
import json

player = {"name": "Pipo", "level": 3, "tags": ["fast", "teal"]}
text = json.dumps(player)
print(text)
back = json.loads(text)
print(back["tags"][0])
`,
        output: '{"name": "Pipo", "level": 3, "tags": ["fast", "teal"]}\nfast',
      },
      {
        heading: 'Saving to a file',
        body: ['`json.dump(data, file)` writes JSON straight into a file and `json.load(file)` reads it back. Python data goes in, the same data comes out.'],
        code: py`
import json

data = {"scores": [10, 20, 30]}
with open("save.json", "w") as f:
    json.dump(data, f)

with open("save.json") as f:
    loaded = json.load(f)
print(loaded)
print(loaded == data)
`,
        output: "{'scores': [10, 20, 30]}\nTrue",
      },
      {
        heading: 'Pretty printing',
        body: ['Pass `indent=2` to make JSON easy for people to read.'],
        code: py`
import json

print(json.dumps({"a": 1, "b": [1, 2]}, indent=2))
`,
        output: '{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n}',
      },
      {
        heading: 'When the JSON is bad',
        body: ['Broken or missing data is normal. Catch `json.JSONDecodeError`. To catch several kinds of error with one answer, put them in brackets as a tuple.'],
        code: py`
import json

def load(text):
    try:
        return json.loads(text)
    except (json.JSONDecodeError, TypeError):
        return {}

print(load('{"a": 1}'))
print(load("{bad"))
print(load(None))
`,
        output: "{'a': 1}\n{}\n{}",
      },
    ],
    takeaways: ['`json.dumps` / `json.loads` convert text.', '`json.dump` / `json.load` work with files.', '`indent=2` makes output readable.', 'Always plan for missing or broken data.'],
    exercises: [
      {
        id: '5-7-a', title: 'Save and load a game',
        prompt: 'Define two functions. `save_game(filename, data)` writes the dictionary to the file as JSON. `load_game(filename)` reads it back, but returns an **empty dictionary** if the file is missing or does not contain valid JSON.',
        starter: '# Define save_game(filename, data) and load_game(filename)\n',
        hint: 'Use json.dump and json.load. In load_game, catch (FileNotFoundError, json.JSONDecodeError) and return {}.',
        solution: 'import json\n\ndef save_game(filename, data):\n    with open(filename, "w") as f:\n        json.dump(data, f)\n\ndef load_game(filename):\n    try:\n        with open(filename) as f:\n            return json.load(f)\n    except (FileNotFoundError, json.JSONDecodeError):\n        return {}',
        checks: [
          {
            type: 'assert', label: 'Saves valid JSON and loads it back',
            code: [defined('save_game'), defined('load_game'), "save_game('g.json', {'level': 3, 'items': ['key']})", 'import json', "assert json.load(open('g.json')) == {'level': 3, 'items': ['key']}, 'save_game should write the dictionary as JSON'", "assert load_game('g.json') == {'level': 3, 'items': ['key']}, 'load_game should give back what save_game wrote'"].join('\n'),
          },
          { type: 'assert', label: 'A missing file gives {}', code: returns('load_game', "load_game('nope.json')", '{}') },
          { type: 'assert', label: 'Broken JSON gives {}', files: { 'bad.json': '{oops' }, code: returns('load_game', "load_game('bad.json')", '{}') },
        ],
      },
      {
        id: '5-7-b', title: 'Merge two score files',
        prompt: 'Define `merge_scores(file_a, file_b)`. Each file holds a JSON dictionary of names and scores. Return one dictionary with everybody. If a name is in both files, keep the **higher** score.',
        sampleFiles: { 'a.json': '{"Sam": 10, "Ava": 5}', 'b.json': '{"Sam": 8, "Leo": 7}' },
        starter: '# Define merge_scores(file_a, file_b)\n',
        hint: 'Load both files. Start with a copy of the first dictionary, then loop over the second and update when the name is new or the score is higher.',
        solution: 'import json\n\ndef merge_scores(file_a, file_b):\n    with open(file_a) as f:\n        a = json.load(f)\n    with open(file_b) as f:\n        b = json.load(f)\n    merged = dict(a)\n    for name, score in b.items():\n        if name not in merged or score > merged[name]:\n            merged[name] = score\n    return merged',
        checks: [
          { type: 'assert', label: 'Keeps the higher score', files: { 'x.json': '{"Sam": 10, "Ava": 5}', 'y.json': '{"Sam": 8, "Leo": 7}' }, code: returns('merge_scores', "merge_scores('x.json', 'y.json')", "{'Sam': 10, 'Ava': 5, 'Leo': 7}") },
          { type: 'assert', label: 'Order of the files does not matter', files: { 'x.json': '{"Sam": 10, "Ava": 5}', 'y.json': '{"Sam": 8, "Leo": 7}' }, code: returns('merge_scores', "merge_scores('y.json', 'x.json')", "{'Sam': 10, 'Leo': 7, 'Ava': 5}") },
          { type: 'assert', label: 'No names in common', files: { 'x.json': '{"A": 1}', 'y.json': '{"B": 2}' }, code: returns('merge_scores', "merge_scores('x.json', 'y.json')", "{'A': 1, 'B': 2}") },
        ],
      },
    ],
  },
  {
    id: 8, slug: 'mini-project', title: 'Mini project: bug hunter', minutes: 15,
    intro: 'Debug broken code and build three tools that survive bad input.',
    sections: [
      {
        heading: 'Read the error from the bottom',
        body: [
          'When Python crashes it prints a **traceback**. Read it from the **bottom**: the last line names the error and says what went wrong, and the lines above show where. The line number points at the code to look at first.',
          'Fix one problem at a time and run again. Often the second error is easier once the first is gone.',
        ],
      },
      {
        heading: 'assert: guard your assumptions',
        body: ['`assert condition, "message"` stops the program with that message when the condition is false. It is a quick way to catch your own mistakes early.'],
        code: py`
def average(nums):
    assert len(nums) > 0, "need at least one number"
    return sum(nums) / len(nums)

try:
    average([])
except AssertionError as e:
    print(e)
`,
        output: 'need at least one number',
      },
      {
        heading: 'Print debugging and off-by-one errors',
        body: ['When a result is wrong, print values inside the function to see what really happens. The most common bug is an **off-by-one** error: `range(4)` stops at 3, so this adds 0 + 1 + 2 + 3, not 4.'],
        code: py`
def mystery(n):
    result = 0
    for i in range(n):
        result = result + i
    return result

print(mystery(4))
`,
        output: '6',
      },
      {
        heading: 'Tools that survive bad input',
        body: ['A robust function decides what to do for every kind of trouble. This one returns `None` for a missing file and -1 for a file that does not hold a number.'],
        code: py`
def read_number_file(filename):
    try:
        with open(filename) as f:
            return int(f.read().strip())
    except FileNotFoundError:
        return None
    except ValueError:
        return -1

with open("n1.txt", "w") as f:
    f.write("42\n")
with open("n2.txt", "w") as f:
    f.write("abc\n")

print(read_number_file("n1.txt"))
print(read_number_file("n2.txt"))
print(read_number_file("n3.txt"))
`,
        output: '42\n-1\nNone',
      },
    ],
    takeaways: ['Read tracebacks from the bottom.', '`assert` catches your own mistakes early.', 'Print values to see what really happens.', 'Decide what every kind of failure should return.'],
    exercises: [
      {
        id: '5-8-a', title: 'Fix the average',
        prompt: 'This function should return the **average** of the numbers in a file (one number per line), or **None** if the file is missing or empty. It crashes right now. Press Run, read the error, and fix every bug.',
        sampleFiles: { 'numbers.txt': '4\n8\n12\n' },
        starter: 'def average_of_file(filename):\n    total = 0\n    count = 0\n    with open(filename) as f:\n        for line in f:\n            total = total + line\n            count = count + 1\n    return total / count\n\nprint(average_of_file("numbers.txt"))',
        hint: 'The lines are text, so convert them with int(line). Then think about a missing file (FileNotFoundError) and an empty file (count would be 0).',
        solution: 'def average_of_file(filename):\n    try:\n        with open(filename) as f:\n            numbers = [int(line) for line in f if line.strip()]\n    except FileNotFoundError:\n        return None\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)\n\nprint(average_of_file("numbers.txt"))',
        checks: [
          { type: 'assert', label: 'Average of 1, 2, 3', files: { 'n.txt': '1\n2\n3\n' }, code: returns('average_of_file', "average_of_file('n.txt')", '2.0') },
          { type: 'assert', label: 'A single number', files: { 'n.txt': '10\n' }, code: returns('average_of_file', "average_of_file('n.txt')", '10.0') },
          { type: 'assert', label: 'An empty file gives None', files: { 'n.txt': '' }, code: returns('average_of_file', "average_of_file('n.txt')", 'None') },
          { type: 'assert', label: 'A missing file gives None', code: returns('average_of_file', "average_of_file('missing.txt')", 'None') },
        ],
      },
      {
        id: '5-8-b', title: 'Tiny calculator',
        prompt: 'Define `calculate(text)` for text like `"3 + 4"` (number, operator, number, separated by spaces) that returns the answer as a float. Operators are `+ - * /`. Return these messages instead when needed: **Invalid format** (not exactly three parts), **Invalid number**, **Unknown operator**, **Cannot divide by zero**.',
        starter: '# Define calculate(text)\n',
        hint: 'text.split() gives the parts. Check there are 3. Use try / except ValueError around float(). Then use if / elif on the operator.',
        solution: 'def calculate(text):\n    parts = text.split()\n    if len(parts) != 3:\n        return "Invalid format"\n    try:\n        a = float(parts[0])\n        b = float(parts[2])\n    except ValueError:\n        return "Invalid number"\n    op = parts[1]\n    if op == "+":\n        return a + b\n    elif op == "-":\n        return a - b\n    elif op == "*":\n        return a * b\n    elif op == "/":\n        if b == 0:\n            return "Cannot divide by zero"\n        return a / b\n    return "Unknown operator"',
        checks: [
          { type: 'assert', label: "'3 + 4' is 7.0", code: returns('calculate', "calculate('3 + 4')", '7.0') },
          { type: 'assert', label: "'10 / 4' is 2.5", code: returns('calculate', "calculate('10 / 4')", '2.5') },
          { type: 'assert', label: "'5 * 2' is 10.0", code: returns('calculate', "calculate('5 * 2')", '10.0') },
          { type: 'assert', label: "'9 - 12' is -3.0", code: returns('calculate', "calculate('9 - 12')", '-3.0') },
          { type: 'assert', label: 'Dividing by zero', code: returns('calculate', "calculate('1 / 0')", "'Cannot divide by zero'") },
          { type: 'assert', label: 'Not a number', code: returns('calculate', "calculate('a + 1')", "'Invalid number'") },
          { type: 'assert', label: 'Unknown operator', code: returns('calculate', "calculate('1 ^ 2')", "'Unknown operator'") },
          { type: 'assert', label: 'Wrong number of parts', code: returns('calculate', "calculate('3 +')", "'Invalid format'") },
        ],
      },
      {
        id: '5-8-c', title: 'Word statistics',
        prompt: 'Define `word_stats(filename)` that returns a dictionary with three keys: `"lines"` (number of lines), `"words"` (number of words) and `"longest"` (the longest word; the first one if tied, or an empty string when there are no words). Return **None** if the file does not exist.',
        sampleFiles: { 'poem.txt': 'roses are red\nviolets are blue\n' },
        starter: '# Define word_stats(filename)\n',
        hint: 'text.splitlines() gives the lines and text.split() gives the words. Catch FileNotFoundError and return None.',
        solution: 'def word_stats(filename):\n    try:\n        with open(filename) as f:\n            text = f.read()\n    except FileNotFoundError:\n        return None\n    lines = text.splitlines()\n    words = text.split()\n    longest = ""\n    for word in words:\n        if len(word) > len(longest):\n            longest = word\n    return {"lines": len(lines), "words": len(words), "longest": longest}',
        checks: [
          { type: 'assert', label: 'Two lines, five words', files: { 't.txt': 'hello world\npython is fun\n' }, code: returns('word_stats', "word_stats('t.txt')", "{'lines': 2, 'words': 5, 'longest': 'python'}") },
          { type: 'assert', label: 'An empty file', files: { 'e.txt': '' }, code: returns('word_stats', "word_stats('e.txt')", "{'lines': 0, 'words': 0, 'longest': ''}") },
          { type: 'assert', label: 'A tie keeps the first word', files: { 't.txt': 'aa bb\n' }, code: returns('word_stats', "word_stats('t.txt')", "{'lines': 1, 'words': 2, 'longest': 'aa'}") },
          { type: 'assert', label: 'A missing file gives None', code: returns('word_stats', "word_stats('missing.txt')", 'None') },
        ],
      },
    ],
  },
]
