import Header from '@/components/layout/Header/Header'
import '../styles/globals.css'
import 'antd/dist/reset.css'
import Footer from '@/components/layout/Footer/Footer'
import { Toaster } from 'react-hot-toast'
import EmailJSInitializer from '@/lib/utils/emailProvider'

export const metadata = {
  title: 'Kaynations Educational Services Ltd',
  description: 'Your description here',
  appleWebApp: {
    title: 'KaynationsEduServicesLtd',
    capable: true,
    statusBarStyle: 'default'
  }
}

export default function RootLayout ({ children }) {
  return (
    <html lang='en'>
      <head>
        <meta
          name='apple-mobile-web-app-title'
          content='KaynationsEduServicesLtd'
        />
      </head>

      <body>
        <EmailJSInitializer />
        <main>{children}</main>
        <Toaster position='top-right' />
        <Footer />
      </body>
    </html>
  )
}
