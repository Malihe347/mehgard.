import Header from './component/Header'
import Hero from './component/Hero'
import TripCard from './component/TripCard'
import { FEATURED_TRIPS } from './data/trips'

export default function App() {
  return (
    <main>
      <Header />
      <Hero />

      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ textAlign: 'right', marginBottom: '32px' }}>
          <span style={{ color: '#34d399', fontSize: '0.85rem', fontWeight: 600 }}>
            مقاصد محبوب و منتخب
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '8px', color: '#fff' }}>
            تجربه‌های بی‌نظیر طبیعت‌گردی
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {FEATURED_TRIPS.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </section>
    </main>
  )
}
