// pages/myserverpage.tsx
import { GetServerSideProps } from 'next'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const getServerSideProps: GetServerSideProps = async () => {
  const genAI = new GoogleGenerativeAI('YOUR_API_KEY')
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
  const result = await model.generateContent('Hello world')

  return {
    props: {
      content: result.response.text(),
    },
  }
}

export default function Page({ content }: { content: string }) {
  return <div>{content}</div>
}
