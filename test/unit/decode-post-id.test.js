/* eslint-disable no-magic-numbers */
const test = require('node:test');
const assert = require('node:assert/strict');
const Hashids = require('hashids/cjs');

const decodePostId = require('../../modules/decode-post-id');

const hashids = new Hashids('', 8, 'abcdefghijklmnopqrstuvwxyz');

test('decodes a valid post hash to one numeric database ID', () => {
    const encoded = hashids.encode(12345);

    assert.equal(decodePostId(hashids, encoded), 12345);
});

test('returns null when Hashids rejects malformed input', () => {
    assert.equal(decodePostId(hashids, 'invalid!'), null);
});

test('returns null when input decodes to no IDs', () => {
    assert.equal(decodePostId(hashids, 'aaaaaaaa'), null);
});

test('returns null when input decodes to multiple IDs', () => {
    const encoded = hashids.encode(123, 456);

    assert.equal(decodePostId(hashids, encoded), null);
});
