export const metadata = {
  title: 'AI Chat Bot',
  description: 'Chatbot inteligente com IA',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: 'system-ui' }}>{children}</body>
    </html>
  )
}
