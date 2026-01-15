export const metadata = {
  title: 'E-commerce Platform',
  description: 'Plataforma de e-commerce com Next.js, Node.js, MongoDB e Stripe',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: 'system-ui' }}>{children}</body>
    </html>
  )
}
