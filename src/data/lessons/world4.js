// World 4: Crate Canyon – Data Structures (9 lessons, 18 exercises)
// Run `npm run verify:lessons` after editing: it executes every example and every solution in real Python.
import { returns, defined, variableEquals } from './helpers.js'

export const world4Lessons = [
  {
    id: 1, slug: 'lists', title: 'Lists: many values in one place', minutes: 8,
    intro: 'Store a whole collection of values under a single name.',
    sections: [
      {
        heading: 'A list holds many values',
        body: ['A **list** keeps several values in order. Write them between square brackets, separated by commas. `len()` tells you how many there are.'],
        code: 'fruits = ["apple", "mango", "kiwi"]\nprint(fruits)\nprint(len(fruits))',
        output: "['apple', 'mango', 'kiwi']\n3",
      },
      {
        heading: 'Positions start at 0',
        body: ['Each item has a position, called an **index**, that starts at 0. Negative numbers count from the end, so `-1` is the last item.'],
        code: 'fruits = ["apple", "mango", "kiwi"]\nprint(fruits[0])\nprint(fruits[2])\nprint(fruits[-1])',
        output: 'apple\nkiwi\nkiwi',
      },
      {
        heading: 'Changing and growing a list',
        body: ['Lists can change. Assign to an index to replace an item, and use `append()` to add a new item at the end.'],
        code: 'fruits = ["apple", "mango", "kiwi"]\nfruits[1] = "banana"\nfruits.append("pear")\nprint(fruits)',
        output: "['apple', 'banana', 'kiwi', 'pear']",
      },
    ],
    takeaways: ['A list is written with `[ ]`.', 'Indexes start at 0; `-1` is the last item.', '`append()` adds to the end.', 'Assigning to an index replaces an item.'],
    exercises: [
      {
        id: '4-1-a', title: 'Edit the colours',
        prompt: 'Change the first colour to **pink**, then add **orange** at the end of the list. The program should print `[\'pink\', \'green\', \'blue\', \'orange\']`.',
        starter: 'colors = ["red", "green", "blue"]\n# Change the first colour and add orange\n\nprint(colors)',
        hint: 'colors[0] = "pink" replaces the first item. colors.append("orange") adds to the end.',
        solution: 'colors = ["red", "green", "blue"]\ncolors[0] = "pink"\ncolors.append("orange")\nprint(colors)',
        checks: [
          { type: 'output', label: 'Prints the edited list', expected: "['pink', 'green', 'blue', 'orange']" },
          { type: 'source', label: 'Uses append()', pattern: '\\.append\\(', message: 'Use append() to add orange.' },
        ],
      },
      {
        id: '4-1-b', title: 'Last item',
        prompt: 'Define `last_item(items)` that **returns** the last item of a list.',
        starter: '# Define last_item(items)\n',
        hint: 'A negative index counts from the end: items[-1]',
        solution: 'def last_item(items):\n    return items[-1]',
        checks: [
          { type: 'assert', label: 'last_item([1, 2, 3]) is 3', code: returns('last_item', 'last_item([1, 2, 3])', '3') },
          { type: 'assert', label: "last_item(['a']) is 'a'", code: returns('last_item', "last_item(['a'])", "'a'") },
          { type: 'assert', label: "last_item(['x', 'y', 'z', 'w']) is 'w'", code: returns('last_item', "last_item(['x', 'y', 'z', 'w'])", "'w'") },
        ],
      },
    ],
  },
  {
    id: 2, slug: 'list-methods-and-slicing', title: 'List tools and slicing', minutes: 9,
    intro: 'Insert, remove, sort and slice: the everyday tools for working with lists.',
    sections: [
      {
        heading: 'Adding and removing',
        body: ['`insert(index, value)` adds at a position, `remove(value)` deletes the first match, and `pop()` removes the last item **and gives it back**.'],
        code: 'nums = [10, 20, 30]\nnums.insert(1, 15)\nnums.remove(30)\nlast = nums.pop()\nprint(nums)\nprint(last)',
        output: '[10, 15]\n20',
      },
      {
        heading: 'Sorting and summing',
        body: [
          '`sorted(list)` gives a **new** sorted list and leaves the original alone. `list.sort()` sorts the list itself. Add `reverse=True` to go from big to small.',
          '`print()` can show several values at once if you separate them with commas. It puts a space between them.',
        ],
        code: 'scores = [40, 10, 30, 20]\nprint(sorted(scores))\nprint(sorted(scores, reverse=True))\nscores.sort()\nprint(scores)\nprint(max(scores), min(scores), sum(scores))',
        output: '[10, 20, 30, 40]\n[40, 30, 20, 10]\n[10, 20, 30, 40]\n40 10 100',
      },
      {
        heading: 'Slicing',
        body: ['A **slice** takes part of a list: `list[start:stop]` includes `start` but stops **before** `stop`. Leave out a number to go to the start or end. `[:]` makes a **copy**.'],
        code: 'letters = ["a", "b", "c", "d", "e"]\nprint(letters[1:3])\nprint(letters[:2])\nprint(letters[-2:])\nprint(letters[::2])',
        output: "['b', 'c']\n['a', 'b']\n['d', 'e']\n['a', 'c', 'e']",
      },
      {
        heading: 'Is it in the list?',
        body: ['The `in` keyword checks whether a value is in a list, just like it did for text.'],
        code: 'letters = ["a", "b", "c"]\nprint("c" in letters)\nprint("z" in letters)',
        output: 'True\nFalse',
      },
    ],
    takeaways: ['`insert`, `remove` and `pop` change a list.', '`sorted()` returns a new list; `.sort()` changes the list.', 'Slices stop before the end number.', '`list[:]` copies a list.'],
    exercises: [
      {
        id: '4-2-a', title: 'Without the smallest',
        prompt: 'Define `without_smallest(nums)` that returns a **new** list with the smallest number removed. It must not change the list that was passed in (work on a copy).',
        starter: '# Define without_smallest(nums)\n',
        hint: 'Make a copy with result = nums[:], then result.remove(min(nums)) and return result.',
        solution: 'def without_smallest(nums):\n    result = nums[:]\n    result.remove(min(nums))\n    return result',
        checks: [
          { type: 'assert', label: 'without_smallest([5, 2, 8]) is [5, 8]', code: returns('without_smallest', 'without_smallest([5, 2, 8])', '[5, 8]') },
          { type: 'assert', label: 'Only one smallest is removed', code: returns('without_smallest', 'without_smallest([4, 1, 1])', '[4, 1]') },
          { type: 'assert', label: 'The original list is not changed', code: [defined('without_smallest'), '_a = [5, 2, 8]', 'without_smallest(_a)', "assert _a == [5, 2, 8], 'Your function changed the original list. Work on a copy, like nums[:]'"].join('\n') },
        ],
      },
      {
        id: '4-2-b', title: 'Top three',
        prompt: 'Define `top_three(scores)` that returns the three **biggest** scores, ordered from biggest to smallest.',
        starter: '# Define top_three(scores)\n',
        hint: 'Sort from big to small with sorted(scores, reverse=True), then take a slice of the first three.',
        solution: 'def top_three(scores):\n    return sorted(scores, reverse=True)[:3]',
        checks: [
          { type: 'assert', label: 'top_three([5, 9, 1, 7, 3])', code: returns('top_three', 'top_three([5, 9, 1, 7, 3])', '[9, 7, 5]') },
          { type: 'assert', label: 'top_three([40, 10, 30, 20])', code: returns('top_three', 'top_three([40, 10, 30, 20])', '[40, 30, 20]') },
          { type: 'assert', label: 'Fewer than three scores', code: returns('top_three', 'top_three([2, 8])', '[8, 2]') },
        ],
      },
    ],
  },
  {
    id: 3, slug: 'looping-over-lists', title: 'Looping over lists', minutes: 9,
    intro: 'Do something with every item: print, add up, filter and build new lists.',
    sections: [
      {
        heading: 'for item in list',
        body: ['A `for` loop can walk through a list one item at a time, just as it walked through the letters of a word.'],
        code: 'pets = ["cat", "dog", "fish"]\nfor pet in pets:\n    print("I like my " + pet)',
        output: 'I like my cat\nI like my dog\nI like my fish',
      },
      {
        heading: 'Running totals',
        body: ['Start a total at 0 and add each item. This is the same pattern you used with `range()`.'],
        code: 'prices = [4, 7, 3]\ntotal = 0\nfor price in prices:\n    total = total + price\nprint(total)',
        output: '14',
      },
      {
        heading: 'Building a new list',
        body: ['Start with an empty list `[]` and `append()` to it inside the loop. Add an `if` to keep only some items.'],
        code: 'nums = [1, 2, 3, 4]\ndoubled = []\nfor n in nums:\n    doubled.append(n * 2)\nprint(doubled)',
        output: '[2, 4, 6, 8]',
      },
      {
        heading: 'Using positions',
        body: ['When you need the position as well as the item, loop over `range(len(list))`.'],
        code: 'pets = ["cat", "dog", "fish"]\nfor i in range(len(pets)):\n    print(i, pets[i])',
        output: '0 cat\n1 dog\n2 fish',
      },
    ],
    takeaways: ['`for item in my_list:` visits each item.', 'Running totals start at 0.', 'Build lists with `[]` and `append()`.', '`range(len(my_list))` gives the positions.'],
    exercises: [
      {
        id: '4-3-a', title: 'Average',
        prompt: 'Define `average(nums)` that returns the average of a list of numbers (the total divided by how many there are).',
        starter: '# Define average(nums)\n',
        hint: 'sum(nums) / len(nums), or add them up yourself in a loop.',
        solution: 'def average(nums):\n    total = 0\n    for n in nums:\n        total = total + n\n    return total / len(nums)',
        checks: [
          { type: 'assert', label: 'average([2, 4, 6]) is 4.0', code: returns('average', 'average([2, 4, 6])', '4.0') },
          { type: 'assert', label: 'average([10]) is 10.0', code: returns('average', 'average([10])', '10.0') },
          { type: 'assert', label: 'average([1, 2]) is 1.5', code: returns('average', 'average([1, 2])', '1.5') },
        ],
      },
      {
        id: '4-3-b', title: 'Keep the evens',
        prompt: 'Define `evens_only(nums)` that returns a **new list** containing only the even numbers, in the same order.',
        starter: '# Define evens_only(nums)\n',
        hint: 'Start with result = []. Loop over nums, and if n % 2 == 0 then result.append(n). Return result.',
        solution: 'def evens_only(nums):\n    result = []\n    for n in nums:\n        if n % 2 == 0:\n            result.append(n)\n    return result',
        checks: [
          { type: 'assert', label: 'evens_only([1, 2, 3, 4, 6])', code: returns('evens_only', 'evens_only([1, 2, 3, 4, 6])', '[2, 4, 6]') },
          { type: 'assert', label: 'No even numbers gives []', code: returns('evens_only', 'evens_only([1, 3, 5])', '[]') },
          { type: 'assert', label: 'Empty list gives []', code: returns('evens_only', 'evens_only([])', '[]') },
        ],
      },
    ],
  },
  {
    id: 4, slug: 'tuples-and-unpacking', title: 'Tuples and unpacking', minutes: 8,
    intro: 'Fixed groups of values, and a neat trick for splitting them apart.',
    sections: [
      {
        heading: 'Tuples are fixed lists',
        body: ['A **tuple** is like a list that cannot be changed after it is made. Write it with round brackets. Use tuples for small fixed groups, such as a point `(x, y)`.'],
        code: 'point = (3, 4)\nprint(point[0])\nprint(len(point))\nprint(point)',
        output: '3\n2\n(3, 4)',
      },
      {
        heading: 'Unpacking',
        body: ['You can split a tuple (or list) into separate variables in one line. This also gives a tidy way to swap two variables.'],
        code: 'point = (3, 4)\nx, y = point\nprint(x)\nprint(y)\n\na = 1\nb = 2\na, b = b, a\nprint(a, b)',
        output: '3\n4\n2 1',
      },
      {
        heading: 'Returning several values',
        body: ['A function can return a tuple, so you can hand back more than one answer. The caller unpacks it.'],
        code: 'def min_max(numbers):\n    return min(numbers), max(numbers)\n\nlow, high = min_max([5, 2, 9])\nprint(low)\nprint(high)\nprint(min_max([5, 2, 9]))',
        output: '2\n9\n(2, 9)',
      },
      {
        heading: 'Position and item together',
        body: ['`enumerate()` gives you the position and the item at the same time, and the loop unpacks each pair for you.'],
        code: 'for i, color in enumerate(["red", "green"]):\n    print(i, color)',
        output: '0 red\n1 green',
      },
    ],
    takeaways: ['Tuples use `( )` and cannot be changed.', 'Unpack with `a, b = pair`.', 'A function can return several values as a tuple.', '`enumerate()` gives position and item.'],
    exercises: [
      {
        id: '4-4-a', title: 'Swap a pair',
        prompt: 'Define `swap(pair)` that takes a tuple of two items and **returns** a new tuple with the two items in reverse order.',
        starter: '# Define swap(pair)\n',
        hint: 'Unpack first: a, b = pair. Then return b, a.',
        solution: 'def swap(pair):\n    a, b = pair\n    return b, a',
        checks: [
          { type: 'assert', label: 'swap((1, 2)) is (2, 1)', code: returns('swap', 'swap((1, 2))', '(2, 1)') },
          { type: 'assert', label: "swap(('a', 'b')) is ('b', 'a')", code: returns('swap', "swap(('a', 'b'))", "('b', 'a')") },
        ],
      },
      {
        id: '4-4-b', title: 'Stats in one call',
        prompt: 'Define `stats(numbers)` that returns **three values** as a tuple: the smallest, the largest and the average. For `[2, 4, 6]` it returns `(2, 6, 4.0)`.',
        starter: '# Define stats(numbers)\n',
        hint: 'return min(numbers), max(numbers), sum(numbers) / len(numbers)',
        solution: 'def stats(numbers):\n    return min(numbers), max(numbers), sum(numbers) / len(numbers)',
        checks: [
          { type: 'assert', label: 'stats([2, 4, 6])', code: returns('stats', 'stats([2, 4, 6])', '(2, 6, 4.0)') },
          { type: 'assert', label: 'stats([10])', code: returns('stats', 'stats([10])', '(10, 10, 10.0)') },
          { type: 'assert', label: 'stats([5, 1, 9, 3])', code: returns('stats', 'stats([5, 1, 9, 3])', '(1, 9, 4.5)') },
        ],
      },
    ],
  },
  {
    id: 5, slug: 'dictionaries', title: 'Dictionaries', minutes: 9,
    intro: 'Look values up by name instead of by position.',
    sections: [
      {
        heading: 'Key and value pairs',
        body: ['A **dictionary** stores **key: value** pairs inside curly brackets. You look up a value by its key, the same way you look up a word in a real dictionary.'],
        code: 'player = {"name": "Pipo", "level": 3}\nprint(player["name"])\nprint(player["level"])',
        output: 'Pipo\n3',
      },
      {
        heading: 'Adding and changing',
        body: ['Assigning to a key either **changes** it (if it exists) or **adds** it (if it does not).'],
        code: 'player = {"name": "Pipo", "level": 3}\nplayer["level"] = 4\nplayer["xp"] = 120\nprint(player)',
        output: "{'name': 'Pipo', 'level': 4, 'xp': 120}",
      },
      {
        heading: 'Safe lookups',
        body: ['Asking for a key that does not exist is an error. Use `in` to check first, or `get()`, which gives `None` (or a default you choose) when the key is missing.'],
        code: 'player = {"name": "Pipo", "level": 4}\nprint("level" in player)\nprint("xp" in player)\nprint(player.get("xp"))\nprint(player.get("xp", 0))',
        output: 'True\nFalse\nNone\n0',
      },
      {
        heading: 'Removing',
        body: ['`del dict[key]` deletes a pair. `pop(key)` deletes it and hands the value back.'],
        code: 'player = {"name": "Pipo", "level": 4, "xp": 120}\ndel player["xp"]\nlevel = player.pop("level")\nprint(level)\nprint(player)',
        output: "4\n{'name': 'Pipo'}",
      },
    ],
    takeaways: ['Dictionaries use `{key: value}`.', 'Look up with `d[key]`; assign to add or change.', '`d.get(key, default)` avoids errors.', '`del` and `pop` remove pairs.'],
    exercises: [
      {
        id: '4-5-a', title: 'Update the inventory',
        prompt: 'Change `inventory` so it ends up as `{\'potion\': 5, \'shield\': 1}`: add a **shield** (1), change **potion** to 5, and remove the **sword**.',
        starter: 'inventory = {"sword": 1, "potion": 3}\n# Add a shield, set potion to 5, remove the sword\n\nprint(inventory)',
        hint: 'inventory["shield"] = 1, then inventory["potion"] = 5, then del inventory["sword"].',
        solution: 'inventory = {"sword": 1, "potion": 3}\ninventory["shield"] = 1\ninventory["potion"] = 5\ndel inventory["sword"]\nprint(inventory)',
        checks: [
          { type: 'assert', label: 'inventory ends up as potion 5 and shield 1', code: variableEquals('inventory', "{'potion': 5, 'shield': 1}") },
        ],
      },
      {
        id: '4-5-b', title: 'Look up an age',
        prompt: 'Define `get_age(people, name)`. `people` is a dictionary of names and ages. Return the age for `name`, or **-1** if the name is not in the dictionary.',
        starter: '# Define get_age(people, name)\n',
        hint: 'people.get(name, -1) does it in one line.',
        solution: 'def get_age(people, name):\n    return people.get(name, -1)',
        checks: [
          { type: 'assert', label: 'Finds an age', code: returns('get_age', "get_age({'Sam': 12, 'Ava': 30}, 'Ava')", '30') },
          { type: 'assert', label: 'Missing name gives -1', code: returns('get_age', "get_age({'Sam': 12}, 'Zed')", '-1') },
          { type: 'assert', label: 'Empty dictionary gives -1', code: returns('get_age', "get_age({}, 'Sam')", '-1') },
        ],
      },
    ],
  },
  {
    id: 6, slug: 'looping-over-dictionaries', title: 'Looping over dictionaries', minutes: 9,
    intro: 'Visit every pair, add up values and count things.',
    sections: [
      {
        heading: 'Looping over keys',
        body: ['A plain `for` loop over a dictionary gives you its **keys**, in the order they were added.'],
        code: 'scores = {"Sam": 10, "Ava": 14, "Leo": 7}\nfor name in scores:\n    print(name)',
        output: 'Sam\nAva\nLeo',
      },
      {
        heading: 'Keys and values together',
        body: ['`items()` gives each pair, and the loop unpacks it into two variables.'],
        code: 'scores = {"Sam": 10, "Ava": 14, "Leo": 7}\nfor name, score in scores.items():\n    print(f"{name} scored {score}")',
        output: 'Sam scored 10\nAva scored 14\nLeo scored 7',
      },
      {
        heading: 'values() and keys()',
        body: ['`values()` gives just the values and `keys()` just the keys. Wrap them in `list()` to see them as a list.'],
        code: 'scores = {"Sam": 10, "Ava": 14, "Leo": 7}\nprint(sum(scores.values()))\nprint(max(scores.values()))\nprint(list(scores.keys()))',
        output: "31\n14\n['Sam', 'Ava', 'Leo']",
      },
      {
        heading: 'Counting with a dictionary',
        body: ['A classic pattern: use a dictionary to count how often things appear. If the key is already there, add 1. Otherwise start it at 1.'],
        code: 'word = "banana"\ncounts = {}\nfor letter in word:\n    if letter in counts:\n        counts[letter] = counts[letter] + 1\n    else:\n        counts[letter] = 1\nprint(counts)',
        output: "{'b': 1, 'a': 3, 'n': 2}",
      },
    ],
    takeaways: ['`for key in d` gives keys.', '`for k, v in d.items()` gives both.', '`d.values()` and `d.keys()` list one side.', 'Counting pattern: start an empty dict and add 1 for each item.'],
    exercises: [
      {
        id: '4-6-a', title: 'Count the letters',
        prompt: 'Define `count_letters(word)` that returns a dictionary showing how many times each letter appears. For `"banana"` it returns `{\'b\': 1, \'a\': 3, \'n\': 2}`.',
        starter: '# Define count_letters(word)\n',
        hint: 'Start with counts = {}. For each letter, either add 1 to counts[letter] or set it to 1. Or use counts[letter] = counts.get(letter, 0) + 1.',
        solution: 'def count_letters(word):\n    counts = {}\n    for letter in word:\n        counts[letter] = counts.get(letter, 0) + 1\n    return counts',
        checks: [
          { type: 'assert', label: "count_letters('banana')", code: returns('count_letters', "count_letters('banana')", "{'b': 1, 'a': 3, 'n': 2}") },
          { type: 'assert', label: "count_letters('aab')", code: returns('count_letters', "count_letters('aab')", "{'a': 2, 'b': 1}") },
          { type: 'assert', label: 'Empty word gives {}', code: returns('count_letters', "count_letters('')", '{}') },
        ],
      },
      {
        id: '4-6-b', title: 'Highest scorer',
        prompt: 'Define `highest_scorer(scores)`. `scores` is a dictionary of names and scores. Return the **name** with the highest score.',
        starter: '# Define highest_scorer(scores)\n',
        hint: 'Loop over scores.items(), keeping track of the best score and its name so far.',
        solution: 'def highest_scorer(scores):\n    best_name = None\n    best_score = None\n    for name, score in scores.items():\n        if best_score is None or score > best_score:\n            best_name = name\n            best_score = score\n    return best_name',
        checks: [
          { type: 'assert', label: 'Picks Ava (14)', code: returns('highest_scorer', "highest_scorer({'Sam': 10, 'Ava': 14, 'Leo': 7})", "'Ava'") },
          { type: 'assert', label: 'Single player', code: returns('highest_scorer', "highest_scorer({'X': 1})", "'X'") },
          { type: 'assert', label: 'Works with negative scores', code: returns('highest_scorer', "highest_scorer({'A': -5, 'B': -2})", "'B'") },
        ],
      },
    ],
  },
  {
    id: 7, slug: 'sets', title: 'Sets: unique values', minutes: 8,
    intro: 'A collection with no duplicates, perfect for membership and comparisons.',
    sections: [
      {
        heading: 'Only unique values',
        body: ['A **set** keeps each value only once and has no fixed order. Write one with curly brackets and no colons. Because the order is not fixed, wrap a set in `sorted()` when you want to print it.'],
        code: 'numbers = {3, 1, 2, 3, 1}\nprint(len(numbers))\nprint(sorted(numbers))',
        output: '3\n[1, 2, 3]',
      },
      {
        heading: 'Removing duplicates',
        body: ['`set(my_list)` turns a list into a set, which removes the duplicates.'],
        code: 'names = ["a", "b", "a", "c", "b"]\nunique = set(names)\nprint(len(unique))\nprint(sorted(unique))',
        output: "3\n['a', 'b', 'c']",
      },
      {
        heading: 'Add, remove and test',
        body: ['`add()` puts a value in, `remove()` takes it out, and `in` checks quickly whether a value is present. An empty set must be made with `set()`, because `{}` makes an empty dictionary.'],
        code: 'seen = set()\nseen.add("red")\nseen.add("blue")\nseen.add("red")\nprint(len(seen))\nprint("red" in seen)\nseen.remove("red")\nprint(sorted(seen))',
        output: "2\nTrue\n['blue']",
      },
      {
        heading: 'Set maths',
        body: ['`&` gives items in **both** sets, `|` gives items in **either**, and `-` gives items in the first but **not** the second.'],
        code: 'a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(a & b))\nprint(sorted(a | b))\nprint(sorted(a - b))',
        output: '[3, 4]\n[1, 2, 3, 4, 5]\n[1, 2]',
      },
    ],
    takeaways: ['Sets keep unique values only.', '`set(list)` removes duplicates.', 'Use `set()` for an empty set.', '`&`, `|` and `-` compare sets.'],
    exercises: [
      {
        id: '4-7-a', title: 'How many different?',
        prompt: 'Define `unique_count(items)` that returns how many **different** values are in a list.',
        starter: '# Define unique_count(items)\n',
        hint: 'len(set(items))',
        solution: 'def unique_count(items):\n    return len(set(items))',
        checks: [
          { type: 'assert', label: 'unique_count([1, 2, 2, 3, 3, 3]) is 3', code: returns('unique_count', 'unique_count([1, 2, 2, 3, 3, 3])', '3') },
          { type: 'assert', label: 'Empty list is 0', code: returns('unique_count', 'unique_count([])', '0') },
          { type: 'assert', label: "Capital letters count as different", code: returns('unique_count', "unique_count(['a', 'A', 'a'])", '2') },
        ],
      },
      {
        id: '4-7-b', title: 'Friends in common',
        prompt: 'Define `common_friends(a, b)` that takes two lists of names and returns a **sorted list** of the names that appear in both.',
        starter: '# Define common_friends(a, b)\n',
        hint: 'Turn both lists into sets, use &, then wrap the result in sorted().',
        solution: 'def common_friends(a, b):\n    return sorted(set(a) & set(b))',
        checks: [
          { type: 'assert', label: 'Two names in common', code: returns('common_friends', "common_friends(['Sam', 'Ava', 'Leo'], ['Leo', 'Zed', 'Sam'])", "['Leo', 'Sam']") },
          { type: 'assert', label: 'Nobody in common', code: returns('common_friends', "common_friends(['A'], ['B'])", '[]') },
          { type: 'assert', label: 'Duplicates are ignored', code: returns('common_friends', "common_friends(['A', 'A', 'B'], ['A', 'A'])", "['A']") },
        ],
      },
    ],
  },
  {
    id: 8, slug: 'comprehensions', title: 'Comprehensions and sorting', minutes: 10,
    intro: 'Build lists, dictionaries and sets in a single readable line.',
    sections: [
      {
        heading: 'List comprehensions',
        body: ['A **list comprehension** builds a list in one line: `[expression for item in something]`. It does the same job as a loop with `append()`.'],
        code: 'squares = [n * n for n in range(1, 6)]\nprint(squares)',
        output: '[1, 4, 9, 16, 25]',
      },
      {
        heading: 'Adding a condition',
        body: ['Put an `if` at the end to keep only some items.'],
        code: 'nums = [1, 2, 3, 4, 5, 6]\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)',
        output: '[2, 4, 6]',
      },
      {
        heading: 'Transforming items',
        body: ['The expression at the front can do anything to each item, such as changing text.'],
        code: 'words = ["pipo", "code"]\nshouted = [w.upper() for w in words]\nprint(shouted)',
        output: "['PIPO', 'CODE']",
      },
      {
        heading: 'Dictionary and set comprehensions',
        body: ['Curly brackets work too. `{key: value for ...}` builds a dictionary and `{value for ...}` builds a set.'],
        code: 'words = ["tree", "sun", "moon"]\nlengths = {w: len(w) for w in words}\nprint(lengths)\nfirst_letters = {w[0] for w in words}\nprint(sorted(first_letters))',
        output: "{'tree': 4, 'sun': 3, 'moon': 4}\n['m', 's', 't']",
      },
      {
        heading: 'Sorting with a key',
        body: ['`sorted()` accepts a `key` function that decides what to sort by. This is where `lambda` from World 3 is handy. When two items tie, they keep their original order.'],
        code: 'words = ["tree", "sun", "moon"]\nprint(sorted(words, key=len))\nprint(sorted(words, key=lambda w: w[-1]))',
        output: "['sun', 'tree', 'moon']\n['tree', 'sun', 'moon']",
      },
    ],
    takeaways: ['`[expr for x in items]` builds a list.', 'Add `if` to filter.', '`{k: v for ...}` and `{x for ...}` build dicts and sets.', '`sorted(items, key=...)` sorts by your own rule.'],
    exercises: [
      {
        id: '4-8-a', title: 'Squares of the odd numbers',
        prompt: 'Define `squares_of_odds(nums)` that returns a list of the **squares of the odd numbers**, in order, using a list comprehension. For `[1, 2, 3, 4, 5]` it returns `[1, 9, 25]`.',
        starter: '# Define squares_of_odds(nums) using a list comprehension\n',
        hint: '[n * n for n in nums if n % 2 == 1]',
        solution: 'def squares_of_odds(nums):\n    return [n * n for n in nums if n % 2 == 1]',
        checks: [
          { type: 'assert', label: 'squares_of_odds([1, 2, 3, 4, 5])', code: returns('squares_of_odds', 'squares_of_odds([1, 2, 3, 4, 5])', '[1, 9, 25]') },
          { type: 'assert', label: 'Only even numbers gives []', code: returns('squares_of_odds', 'squares_of_odds([2, 4])', '[]') },
          { type: 'assert', label: 'Negative odd numbers', code: returns('squares_of_odds', 'squares_of_odds([-3, 2])', '[9]') },
          { type: 'source', label: 'Uses a list comprehension', pattern: '\\[[^\\]]*\\bfor\\b[^\\]]*\\bin\\b', message: 'Write it as a list comprehension: [ ... for ... in ... ]' },
        ],
      },
      {
        id: '4-8-b', title: 'Shortest first',
        prompt: 'Define `by_length(words)` that returns the words sorted from **shortest to longest**. Use `sorted()` with a `key`. Words with the same length keep their original order.',
        starter: '# Define by_length(words)\n',
        hint: 'sorted(words, key=len)',
        solution: 'def by_length(words):\n    return sorted(words, key=len)',
        checks: [
          { type: 'assert', label: "by_length(['pear', 'fig', 'banana'])", code: returns('by_length', "by_length(['pear', 'fig', 'banana'])", "['fig', 'pear', 'banana']") },
          { type: 'assert', label: 'Ties keep their order', code: returns('by_length', "by_length(['bb', 'aa', 'c'])", "['c', 'bb', 'aa']") },
          { type: 'source', label: 'Uses key=', pattern: 'key\\s*=', message: 'Pass key=len to sorted().' },
        ],
      },
    ],
  },
  {
    id: 9, slug: 'mini-project', title: 'Mini project: data detective', minutes: 14,
    intro: 'Combine lists, dictionaries and loops to analyse real-looking data.',
    sections: [
      {
        heading: 'A list of dictionaries',
        body: ['Real data often comes as a **list of dictionaries**: one dictionary per person or item. Loop over the list, and look up fields by key.'],
        code: 'students = [\n    {"name": "Sam", "score": 82},\n    {"name": "Ava", "score": 95},\n]\nfor student in students:\n    print(f"{student[\'name\']}: {student[\'score\']}")\nbest = max(students, key=lambda s: s["score"])\nprint(best["name"])',
        output: 'Sam: 82\nAva: 95\nAva',
      },
      {
        heading: 'Splitting and joining text',
        body: ['`split()` breaks text into a list of words at the spaces. `"-".join(list)` does the opposite: it glues a list of text together with a separator.'],
        code: 'sentence = "the cat and the hat"\nwords = sentence.split()\nprint(words)\nprint(len(words))\nprint("-".join(["a", "b", "c"]))',
        output: "['the', 'cat', 'and', 'the', 'hat']\n5\na-b-c",
      },
      {
        heading: 'Your turn',
        body: ['Two small analysis tools to build. Think about which data structure fits each job before you write any code, and test with your own examples using Run.'],
      },
    ],
    takeaways: ['A list of dictionaries is a table of records.', '`split()` and `join()` convert between text and lists.', 'Pick the data structure that matches the job.'],
    exercises: [
      {
        id: '4-9-a', title: 'Average score',
        prompt: 'Define `average_score(students)`. `students` is a list of dictionaries, each with a `"score"` key. Return the average score.',
        starter: '# Define average_score(students)\n',
        hint: 'Add up student["score"] for every student in a loop, then divide by len(students).',
        solution: 'def average_score(students):\n    total = 0\n    for student in students:\n        total = total + student["score"]\n    return total / len(students)',
        checks: [
          { type: 'assert', label: 'Two students (80, 90)', code: returns('average_score', "average_score([{'name': 'A', 'score': 80}, {'name': 'B', 'score': 90}])", '85.0') },
          { type: 'assert', label: 'One student', code: returns('average_score', "average_score([{'name': 'A', 'score': 70}])", '70.0') },
          { type: 'assert', label: 'Decimal average', code: returns('average_score', "average_score([{'score': 70}, {'score': 71}])", '70.5') },
        ],
      },
      {
        id: '4-9-b', title: 'Most common word',
        prompt: 'Define `most_common_word(text)` that returns the word used most often. **Ignore upper and lower case**. If there is a tie, return the word that appears **first** in the text.',
        starter: '# Define most_common_word(text)\n',
        hint: 'Use text.lower().split(), count each word in a dictionary, then loop over the dictionary keeping the word with the highest count (only replace it when a count is strictly bigger).',
        solution: 'def most_common_word(text):\n    counts = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    best = None\n    best_count = 0\n    for word in counts:\n        if counts[word] > best_count:\n            best = word\n            best_count = counts[word]\n    return best',
        checks: [
          { type: 'assert', label: "'the cat and the hat' gives 'the'", code: returns('most_common_word', "most_common_word('the cat and the hat')", "'the'") },
          { type: 'assert', label: 'A tie returns the first word', code: returns('most_common_word', "most_common_word('a b b a')", "'a'") },
          { type: 'assert', label: 'Ignores capital letters', code: returns('most_common_word', "most_common_word('Go go GO stop')", "'go'") },
        ],
      },
    ],
  },
]
