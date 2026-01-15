export const metadata = {
  title: 'Social Media Dashboard',
  description: 'Dashboard analítico para redes sociais',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: 'system-ui' }}>{children}</body>
    </html>
  )
}
