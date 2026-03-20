'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const people = [
  { src: '/images/person1.jpg', alt: 'Woman smiling in a boat on the river', span: 'row-span-2' },
  { src: '/images/person2.jpg', alt: 'Woman with education shirt', span: '' },
  { src: '/images/person5.jpg', alt: 'Two women embracing and laughing', span: '' },
  { src: '/images/person3.jpg', alt: 'Woman holding natural fibers', span: '' },
  { src: '/images/person4.png', alt: 'Two women walking in the forest', span: '' },
]

export default function PeopleGallery() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="font-mono text-xs text-gold tracking-[0.25em] uppercase mb-4">
            The People Behind the Numbers
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-bold leading-tight">
            Every metric has a <span className="text-sage italic">human story</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-4 max-md:grid-cols-2 gap-3 auto-rows-[200px] max-md:auto-rows-[160px]">
          {people.map((person, i) => (
            <motion.div
              key={person.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group ${
                i === 0 ? 'row-span-2 max-md:row-span-1' : ''
              }`}
            >
              <Image
                src={person.src}
                alt={person.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
