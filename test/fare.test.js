import test from 'node:test'
import assert from 'node:assert/strict'
import { fare } from '../src/fare.js'

test('the first mile', () => { assert.equal(fare(0.4, 12), 400); assert.equal(fare(1, 12), 400) })
test('then by the distance', () => assert.equal(fare(2.3, 12), 645))
test('20% more at night', () => { assert.equal(fare(1, 22), 480); assert.equal(fare(1, 5), 480); assert.equal(fare(1, 6), 400) })
