"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

function Counter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [target, duration])

  return <span>{count}</span>
}

export default function TrustBar() {
  return (
    <section className="bg-gray-50 py-8 px-4 md:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

        {/* Years */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-blue-600">
            <Counter target={14} />+
          </h2>
          <p className="text-gray-600 mt-1">Years Experience</p>
        </motion.div>

        {/* Students */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-blue-600">
            <Counter target={1000} />+
          </h2>
          <p className="text-gray-600 mt-1">Students Taught</p>
        </motion.div>

        {/* Batch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-blue-600">
            <Counter target={30} />
          </h2>
          <p className="text-gray-600 mt-1">Students per Batch</p>
        </motion.div>

      </div>
    </section>
  )
}