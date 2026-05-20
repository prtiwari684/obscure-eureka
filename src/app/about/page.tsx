import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About a B.Tech AIML student at Symbiosis Institute of Technology, Pune, with an interest in finance markets and simple technical writing.',
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">About</h1>

      <p className="mt-6 text-lg leading-8 text-gray-700">
        I am a first-year B.Tech student in Artificial Intelligence and Machine Learning at
        Symbiosis Institute of Technology, Pune. I am interested in technology, problem-solving,
        and building useful things with code.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-700">
        Along with AI and ML, I also have a strong interest in financial markets. I like learning
        how markets work, how information moves, and how finance connects with technology in the
        real world.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-700">
        This blog is where I share what I learn in a simple and practical way. My goal is to turn
        complex topics into clear articles that are easy to read and useful for students and retail
        readers.
      </p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold">What I focus on</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
          <li>Artificial Intelligence and Machine Learning.</li>
          <li>Financial markets and market structure.</li>
          <li>Simple explanations of technical topics.</li>
          <li>Building useful web content with Next.js and markdown.</li>
        </ul>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        This content is for educational purposes only and should not be treated as financial advice.
      </p>
    </main>
  )
}