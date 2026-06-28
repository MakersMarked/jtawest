import { useEffect, useState } from 'react'

interface Props {
  message: string
  onDone: () => void
}

export default function Toast({ message, onDone }: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!message) return
    setVisible(true)
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onDone, 200)
    }, 2500)
    return () => clearTimeout(t)
  }, [message, onDone])

  return (
    <div className={`toast${visible ? ' show' : ''}`}>
      {message}
    </div>
  )
}
