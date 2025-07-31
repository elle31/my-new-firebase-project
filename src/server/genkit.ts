// src/pages/api/chat.ts
import { ai } from '../server/genkit';

export default async function handler(req, res) {
  const result = await ai.run('your-flow', { input: 'hello' });
  res.status(200).json({ result });
}
