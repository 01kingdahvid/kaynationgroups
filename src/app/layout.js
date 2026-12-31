import Header from '@/components/layout/Header/Header'
import '../styles/globals.css'
import 'antd/dist/reset.css'
import Footer from '@/components/layout/Footer/Footer'
import { Toaster } from 'react-hot-toast'
import EmailJSInitializer from '@/lib/utils/emailProvider'





export default function RootLayout ({ children }) {
  return (
    <html>
      <body>
        <EmailJSInitializer /> 
         <main>{children}</main>
        <Toaster position='top-right' />
        <Footer />
      </body>
    </html>
  )
}
