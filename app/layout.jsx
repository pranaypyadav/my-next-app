import './globals.css';
import ThemeProvider from "../Context/ThemeContext"
import Header from './_components/Header';
export const metadata = {
  title: {
    template: "%s | Technical Agency",
    default: "Technical Agency",
  },
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body
      >
        <ThemeProvider>
          <Header></Header>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}



// Server components execute only on the server 
// Client components execute on the server as well as on the client