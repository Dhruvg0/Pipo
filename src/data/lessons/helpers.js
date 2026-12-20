// Shared builders for exercise checks that call the learner's own functions.
// Keep test calls single-quoted, e.g. greet('Sam').
export const defined = (name) => `assert callable(globals().get('${name}')), 'Define a function called ${name}().'`

// The call must RETURN the expected value
export const returns = (name, call, expected) =>
  [defined(name), `_got = ${call}`, `assert _got == ${expected}, "${call} should return " + repr(${expected}) + " but returned " + repr(_got)`].join('\n')

// The call must PRINT the expected text
export const prints = (name, call, expected) =>
  [
    defined(name),
    'import io, contextlib',
    '_buf = io.StringIO()',
    'with contextlib.redirect_stdout(_buf):',
    `    ${call}`,
    '_out = _buf.getvalue().strip()',
    `assert _out == ${expected}, "${call} should print " + repr(${expected}) + " but printed " + repr(_out)`,
  ].join('\n')

// A variable must exist and equal the expected value
export const variableEquals = (name, expected) =>
  [`assert '${name}' in globals(), 'Keep a variable called ${name}.'`, `assert ${name} == ${expected}, "${name} should be " + repr(${expected}) + " but is " + repr(${name})`].join('\n')

// The call must RAISE the given exception type
export const raises = (name, call, exception) =>
  [defined(name), 'try:', `    ${call}`, `except ${exception}:`, '    pass', 'else:', `    raise AssertionError("${call} should raise ${exception}")`].join('\n')
