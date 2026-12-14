import assert from 'node:assert/strict';
import test from 'node:test';
import { tideDisplacement } from '../src/data/tide.ts';

test('the mesh follows the pointer locally and the upper plane reacts more strongly', () => {
  assert.equal(tideDisplacement(160,0,2,0),0);
  assert.equal(tideDisplacement(-200,0,2,0),0);
  assert.ok(Math.abs(tideDisplacement(159,0,2,0)) < .01);
  assert.ok(tideDisplacement(0,0,2,0) < tideDisplacement(0,0,0,0));
  assert.notEqual(tideDisplacement(0,0,1,0),tideDisplacement(0,0,1,1));
});
