import test from 'node:test';
import assert from 'node:assert/strict';
import { MAP_MINIMUM_SHORT_SIDE, mapMinimumHeight } from '../src/map-minimum.js';

test('manual map minimum keeps the shorter image side usable for both aspect directions', () => {
  assert.equal(MAP_MINIMUM_SHORT_SIDE,120);
  assert.equal(mapMinimumHeight(100,300,900),360);
  assert.equal(mapMinimumHeight(300,100,900),120);
  assert.equal(mapMinimumHeight(100,100,900),120);
});

test('manual map minimum follows all four display rotations', () => {
  assert.deepEqual([0,90,180,270].map(rotation=>mapMinimumHeight(300,100,900,rotation)),[120,360,120,360]);
});

test('available width bounds the entire proportional image, even below the preferred minimum', () => {
  assert.equal(mapMinimumHeight(100,300,90),270);
  assert.equal(mapMinimumHeight(300,100,90),30);
  assert.equal(mapMinimumHeight(100,300,90,90),30);
});

test('missing image dimensions use the existing 4:3 placeholder without depending on rotation', () => {
  assert.equal(mapMinimumHeight(undefined,undefined,800),120);
  assert.equal(mapMinimumHeight(0,0,800,90),120);
  assert.equal(mapMinimumHeight(NaN,100,80),60);
});

test('an unmeasurable container cannot create a spurious minimum', () => {
  for (const width of [0,-1,NaN,Infinity,undefined]) assert.equal(mapMinimumHeight(100,300,width),0);
});
