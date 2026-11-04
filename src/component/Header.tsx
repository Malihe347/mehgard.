import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          Tourguide
        </a>

        <nav className={styles.nav}>
          <a href="#destinations" className={styles.navLink}>Destinations</a>
          <a href="#tours" className={styles.navLink}>Tours</a>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
        </nav>

        <div className={styles.actions}>
          <button type="button" className={styles.btnPrimary}>
            Book a Tour
          </button>
        </div>
      </div>
    </header>
  )
}
