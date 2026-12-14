import assert from 'node:assert/strict';
import test from 'node:test';
import { sculptureShapes, buildKnowledgeModel, particleCount } from '../src/scripts/home/knowledgeShapes.ts';

test('backend sculpture has eight distinct models with stable particle correspondence', () => {
  assert.deepEqual(sculptureShapes, ['cloud','api','security','cache','containers','infrastructure','terminal','database']);
  const silhouettes = new Set();
  for (const name of sculptureShapes) {
    const dots = buildKnowledgeModel(name);
    assert.equal(dots.length,particleCount);
    assert.deepEqual(dots,buildKnowledgeModel(name));
    const positions = dots.map(dot => dot.position);
    assert.ok(positions.every(point => point.length === 3));
    assert.ok(positions.flat().every(n => Number.isFinite(n) && Math.abs(n) < 1), name);
    assert.ok(new Set(positions.map(p => p.join(','))).size > particleCount*.9, name);
    for(const dot of dots) assert.match(dot.color,/^#[\da-f]{6}$/i);
    silhouettes.add(JSON.stringify(positions));
  }
  assert.equal(silhouettes.size,sculptureShapes.length);
});

test('all six connections have a continuous packet path', () => {
  const links = buildKnowledgeModel('api').filter(dot => dot.signal !== undefined);
  assert.equal(links.length,6*48);
  assert.ok(links.every(dot => Number.isFinite(dot.signal)));
});
