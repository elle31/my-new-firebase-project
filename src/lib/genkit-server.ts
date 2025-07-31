// lib/genkit-server.ts
import fs from 'fs'
import path from 'path'

export async function handler() {
  const data = fs.readFileSync(path.resolve('./data.json'), 'utf8')
  return JSON.parse(data)
}
