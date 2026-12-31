import test from 'node:test'
import assert from 'node:assert/strict'
import { fare, split, withAirportFee } from '../src/fare.js'

test('the first mile', () => { assert.equal(fare(0.4, 12), 400); assert.equal(fare(1, 12), 400) })
test('then by the distance', () => assert.equal(fare(2.3, 12), 645))
test('20% more at night', () => { assert.equal(fare(1, 22), 480); assert.equal(fare(1, 5), 480); assert.equal(fare(1, 6), 400) })
test('members pay no airport fee', () => assert.equal(withAirportFee({ airport: true, member: true }, 400), 400))
test('four people share a ride', () => assert.deepEqual(split(2000, 4), [500, 500, 500, 500]))
