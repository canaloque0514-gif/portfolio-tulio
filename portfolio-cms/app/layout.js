export const metadata = {
  title: 'Portfolio CMS',
  description: 'Sistema de gerenciamento de conteúdo para portfólios',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, fontFamily: 'system-ui' }}>{children}</body>
    </html>
  )
}
