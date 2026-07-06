import { Hero } from '@/components/off/Hero'
import { Work } from '@/components/sections/Work'
import { About } from '@/components/sections/About'
import { Stack } from '@/components/sections/Stack'
import { Footer } from '@/components/sections/Footer'

export default function Page() {
  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      <Hero subject="TELIMBERE DIVIN" />
      <Work />
      <About />
      <Stack />
      <Footer />
    </main>
  )
}
