'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

export default function SocialDashboard() {
  const [metrics, setMetrics] = useState({
    followers: 12543,
    engagement: 8.5,
    posts: 234,
    reach: 45678
  })

  const [chartData, setChartData] = useState([
    { day: 'Seg', value: 65 },
    { day: 'Ter', value: 78 },
    { day: 'Qua', value: 90 },
    { day: 'Qui', value: 81 },
    { day: 'Sex', value: 95 },
    { day: 'Sáb', value: 72 },
    { day: 'Dom', value: 68 },
  ])

  useEffect(() => {
    // Simula atualização em tempo real
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        followers: prev.followers + Math.floor(Math.random() * 10),
        engagement: (prev.engagement + (Math.random() - 0.5) * 0.1).toFixed(1)
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const maxValue = Math.max(...chartData.map(d => d.value))

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>📊 Social Media Dashboard</h1>
        <div className={styles.liveIndicator}>
          <span className={styles.pulse}>🔴</span> Live
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <div className={styles.icon}>👥</div>
            <div>
              <h3>{metrics.followers.toLocaleString()}</h3>
              <p>Seguidores</p>
              <span className={styles.growth}>+12% ↑</span>
            </div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.icon}>❤️</div>
            <div>
              <h3>{metrics.engagement}%</h3>
              <p>Engajamento</p>
              <span className={styles.growth}>+5% ↑</span>
            </div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.icon}>📝</div>
            <div>
              <h3>{metrics.posts}</h3>
              <p>Posts</p>
              <span className={styles.neutral}>0% →</span>
            </div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.icon}>👁️</div>
            <div>
              <h3>{metrics.reach.toLocaleString()}</h3>
              <p>Alcance</p>
              <span className={styles.growth}>+18% ↑</span>
            </div>
          </div>
        </div>

        <div className={styles.chartSection}>
          <h2>Engajamento Semanal</h2>
          <div className={styles.chart}>
            {chartData.map((data, index) => (
              <div key={index} className={styles.bar}>
                <div 
                  className={styles.barFill}
                  style={{ height: `${(data.value / maxValue) * 100}%` }}
                >
                  <span className={styles.barValue}>{data.value}</span>
                </div>
                <span className={styles.barLabel}>{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.recentActivity}>
          <h2>Atividade Recente</h2>
          <div className={styles.activityList}>
            <div className={styles.activityItem}>
              <span className={styles.activityIcon}>📸</span>
              <div>
                <p><strong>Novo post publicado</strong></p>
                <small>Há 2 horas</small>
              </div>
              <span className={styles.activityMetric}>+234 likes</span>
            </div>
            <div className={styles.activityItem}>
              <span className={styles.activityIcon}>💬</span>
              <div>
                <p><strong>Comentário respondido</strong></p>
                <small>Há 4 horas</small>
              </div>
              <span className={styles.activityMetric}>+12 respostas</span>
            </div>
            <div className={styles.activityItem}>
              <span className={styles.activityIcon}>🎥</span>
              <div>
                <p><strong>Story publicado</strong></p>
                <small>Há 6 horas</small>
              </div>
              <span className={styles.activityMetric}>+567 views</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
