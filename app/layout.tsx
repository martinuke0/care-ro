export const metadata = {
  title: 'CareRO - Îngrijire la domiciliu România',
  description: 'Găsește îngrijitori verificați pentru seniori'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}
