import test from 'node:test'
import assert from 'node:assert/strict'
import { validateUsername, validateSignup, validatePassword } from '../src/lib/validation.js'
import { rankFor } from '../src/lib/ranks.js'

test('profile username validation matches signup and database constraints', () => {
  for (const name of ['Pipo_learner', '  Alice123  ', 'abc', 'a'.repeat(20)]) {
    assert.equal(validateUsername(name), '')
    assert.equal(validateSignup({username:name,email:'test@example.com',password:'Password123'}).username,undefined)
  }
  for (const name of ['', 'ab', 'a'.repeat(21), 'bad name','x.y','🍬jelly']) {
    assert.ok(validateUsername(name))
    assert.equal(validateSignup({username:name,email:'test@example.com',password:'Password123'}).username,validateUsername(name))
  }
})
test('password requirements stay unchanged', () => {
  assert.ok(validatePassword('password'))
  assert.ok(validatePassword('passwordlong'))
  assert.equal(validatePassword('Password123'),'')
})
test('profile uses existing rank boundaries', () => {
  assert.equal(rankFor(0).rank.name,'Newbie')
  assert.equal(rankFor(100).rank.name,'Explorer')
  assert.equal(rankFor(4700).next,null)
  assert.equal(rankFor(4700).progress,1)
})
