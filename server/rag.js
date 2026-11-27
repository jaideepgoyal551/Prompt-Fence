export const MAX_KNOWLEDGE_CHARACTERS = 80000
export const MAX_CHUNKS_PER_BOT = 100

export function splitIntoChunks(input, chunkSize = 900, overlap = 120) {
  const text = input
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  if (!text) return []

  const chunks = []
  let start = 0

  while (start < text.length) {
    let end = Math.min(start + chunkSize, text.length)

    if (end < text.length) {
      const boundary = text.lastIndexOf(' ', end)
      if (boundary > start + chunkSize * 0.65) end = boundary
    }

    const chunk = text.slice(start, end).trim()
    if (chunk) chunks.push(chunk)
    if (end >= text.length) break

    start = Math.max(start + 1, end - overlap)
    while (/\s/.test(text[start] ?? '')) start += 1
  }

  return chunks
}

export function cosineSimilarity(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) {
    return 0
  }

  let dot = 0
  let leftMagnitude = 0
  let rightMagnitude = 0

  for (let index = 0; index < left.length; index += 1) {
    dot += left[index] * right[index]
    leftMagnitude += left[index] ** 2
    rightMagnitude += right[index] ** 2
  }

  if (!leftMagnitude || !rightMagnitude) return 0
  return dot / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude))
}

export function selectRelevantChunks(chunks, queryEmbedding, limit = 5) {
  return chunks
    .map((chunk) => ({
      ...chunk,
      score: cosineSimilarity(chunk.embedding, queryEmbedding),
    }))
    .sort((left, right) => right.score - left.score)
    .slice(0, limit)
}
