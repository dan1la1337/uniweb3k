function WelcomeBanner({ isMorning }) {
  return (
    <div className={isMorning ? 'welcome-banner welcome-banner--morning' : 'welcome-banner welcome-banner--evening'}>
      {isMorning ? '☀️ Доброе утро!' : '🌙 Добрый вечер!'}
    </div>
  )
}

export default WelcomeBanner
