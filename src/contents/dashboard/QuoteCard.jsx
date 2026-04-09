// const quotes = [
//   {
//     quote:
//       "Do not save what is left after spending, but spend what is left after saving.",
//     author: "Warren Buffett",
//     importance:
//       "This teaches discipline. Saving first helps you build stability before unnecessary spending eats into your income.",
//   },
//   {
//     quote:
//       "A budget is telling your money where to go instead of wondering where it went.",
//     author: "Dave Ramsey",
//     importance:
//       "A budget helps you stay intentional. It reduces waste, improves control, and supports long-term goals.",
//   },
//   {
//     quote: "Beware of little expenses. A small leak will sink a great ship.",
//     author: "Benjamin Franklin",
//     importance:
//       "Small repeated expenses can become major financial drains. Tracking them improves awareness and spending habits.",
//   },
//   {
//     quote:
//       "Financial freedom is available to those who learn about it and work for it.",
//     author: "Robert Kiyosaki",
//     importance:
//       "Financial literacy matters because it helps you make smarter choices about spending, debt, saving, and investing.",
//   },
// ]

// const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]

// const FinancialLiteracyCard = () => {
//   return (
//     <div className="flex h-full min-h-70 flex-col justify-between rounded-2xl border p-5 shadow-lg">
//       <div>
//         <p className="mb-2 text-sm font-medium tracking-wider text-primary uppercase dark:text-[#3deebc]">
//           Financial Literacy
//         </p>

//         <h3 className="mb-4 text-xl font-semibold">Why it matters</h3>

//         <p className="text-base leading-7 italic">“{randomQuote.quote}”</p>

//         <p className="mt-3 text-sm font-medium text-[#3deebc]">
//           — {randomQuote.author}
//         </p>
//       </div>

//       <div className="mt-6 rounded-xl p-4">
//         <p className="mb-2 text-sm font-semibold">Importance</p>
//         <p className="text-sm leading-6">{randomQuote.importance}</p>
//       </div>
//     </div>
//   )
// }

// export default FinancialLiteracyCard

import { useEffect, useState } from "react"

const quotes = [
  {
    quote:
      "Do not save what is left after spending, but spend what is left after saving.",
    author: "Warren Buffett",
    importance:
      "This teaches discipline. Saving first helps you build stability before unnecessary spending eats into your income.",
  },
  {
    quote:
      "A budget is telling your money where to go instead of wondering where it went.",
    author: "Dave Ramsey",
    importance:
      "A budget helps you stay intentional. It reduces waste, improves control, and supports long-term goals.",
  },
  {
    quote: "Beware of little expenses. A small leak will sink a great ship.",
    author: "Benjamin Franklin",
    importance:
      "Small repeated expenses can become major financial drains. Tracking them improves awareness and spending habits.",
  },
  {
    quote:
      "Financial freedom is available to those who learn about it and work for it.",
    author: "Robert Kiyosaki",
    importance:
      "Financial literacy matters because it helps you make smarter choices about spending, debt, saving, and investing.",
  },
]

const FinancialLiteracyCard = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length)
    }, 60000) // 60 seconds

    return () => clearInterval(interval) // cleanup
  }, [])

  const current = quotes[index]

  return (
    <div className="mb-3 justify-center rounded-2xl border p-5 shadow-lg">
      <div>
        <p className="mb-2 text-sm font-medium tracking-wider text-primary uppercase dark:text-[#3deebc]">
          Financial Literacy
        </p>

        <h3 className="mb-2 text-xl font-semibold">Why it matters</h3>

        <p className="text-base leading-7 italic">“{current.quote}”</p>

        <p className="mt-2 text-sm font-medium text-primary dark:text-[#3deebc]">
          — {current.author}
        </p>
      </div>

      <div className="rounded-xl p-4">
        <p className="mb-2 text-sm font-semibold">Importance</p>
        <p className="text-sm leading-6">{current.importance}</p>
      </div>
    </div>
  )
}

export default FinancialLiteracyCard
