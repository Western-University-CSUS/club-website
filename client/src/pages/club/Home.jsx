import { useEffect, useState } from 'react'
import { getHealth } from '../../api/health'

export default function Home() {
  const [apiStatus, setApiStatus] = useState('checking…')

  useEffect(() => {
    getHealth()
      .then(() => setApiStatus('ok'))
      .catch(() => setApiStatus('unreachable'))
  }, [])

  return (
    <>
      <h1>CSUS Home</h1>
      <p role="status">API: {apiStatus}</p>
    </>
  )
}