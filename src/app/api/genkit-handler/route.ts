// app/api/genkit-handler/route.ts
import { handler } from '@/lib/genkit-server'

export async function GET() {
  const result = await handler()
  return Response.json(result)
}
