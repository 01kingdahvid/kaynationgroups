import Header from '@/components/layout/Header/Header';
import '../styles/globals.css';
import "antd/dist/reset.css";
import Footer from '@/components/layout/Footer/Footer';


export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        
        {children}
        <Footer />
      </body>
    </html>
  );
}
