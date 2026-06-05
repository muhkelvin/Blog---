import Navbar from '@/components/layout/Navbar'
import { Toaster } from 'react-hot-toast'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            background: '#334155',
            color: '#fff',
            fontFamily: 'var(--font-sans)',
          },
          success: {
            style: { background: '#059669' },
          },
          error: {
            style: { background: '#dc2626' },
          },
        }}
      />
    </>
  )
}
