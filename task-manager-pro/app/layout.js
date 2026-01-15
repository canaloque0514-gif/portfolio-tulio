export const metadata = {
  title: 'Task Manager Pro',
  description: 'Gerenciador de tarefas com React, PostgreSQL, Socket.io e Redux',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: 'system-ui' }}>{children}</body>
    </html>
  )
}
