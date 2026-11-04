import type { Trip } from '../data/trips'
import styles from './TripCard.module.css'

interface TripCardProps {
  trip: Trip
}

export default function TripCard({ trip }: TripCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={trip.imageUrl} alt={trip.title} className={styles.image} loading="lazy" />
        {trip.tag && <span className={styles.badge}>{trip.tag}</span>}
        <span className={styles.rating}>★ {trip.rating}</span>
      </div>

      <div className={styles.content}>
        <span className={styles.location}>{trip.location}</span>
        <h3 className={styles.title}>{trip.title}</h3>
        <div className={styles.meta}>{trip.duration}</div>

        <div className={styles.footer}>
          <span className={styles.priceValue}>{trip.price}</span>
          <button type="button" className={styles.bookBtn}>
            Book Tour
          </button>
        </div>
      </div>
    </article>
  )
}
