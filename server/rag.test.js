import assert from 'node:assert/strict'
import test from 'node:test'
import { cosineSimilarity, selectRelevantChunks, splitIntoChunks } from './rag.js'

test('splitIntoChunks keeps the source in bounded, overlapping sections', () => {
  const text = 'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu'
  const chunks = splitIntoChunks(text, 24, 6)

  assert.ok(chunks.length > 1)
  assert.ok(chunks.every((chunk) => chunk.length <= 24))
  assert.ok(chunks.join(' ').includes('lambda mu'))
})

test('cosine similarity ranks the most relevant knowledge first', () => {
  const chunks = [
    { content: 'unrelated', embedding: [0, 1] },
    { content: 'relevant', embedding: [1, 0] },
  ]

  assert.equal(cosineSimilarity([1, 0], [1, 0]), 1)
  assert.equal(selectRelevantChunks(chunks, [1, 0])[0].content, 'relevant')
})
