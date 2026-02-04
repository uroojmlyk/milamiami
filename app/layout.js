import './globals.css';

export const metadata = {
  title: 'MILA Miami - Luxury Boutique Hotel',
  description: 'Experience luxury redefined at MILA Miami',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}