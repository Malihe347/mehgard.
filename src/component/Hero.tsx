import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.badge}>Discover Untouched Nature</span>

        <h1 className={styles.title}>
          Explore The Wild Beauty of <span className={styles.titleHighlight}>Gilan & Beyond</span>
        </h1>

        <p className={styles.subtitle}>
          Immerse yourself in deep forests, misty mountain peaks, and authentic guided journeys crafted for conscious travelers.
        </p>

        <form className={styles.searchBar} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Where to?</label>
            <input 
              type="text" 
              placeholder="e.g. Masal, Talesh, Anzali" 
              className={styles.input} 
            />
          </div>

          <div className={styles.divider} />

          <div className={styles.inputGroup}>
            <label className={styles.inputLabel}>Date</label>
            <input 
              type="text" 
              placeholder="Select season / date" 
              className={styles.input} 
            />
          </div>

          <button type="submit" className={styles.searchBtn}>
            Explore
          </button>
        </form>
      </div>
    </section>
  )
}
