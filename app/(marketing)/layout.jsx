
export default function RootLayout({
  children,
}) {
  return (
    <
      >
      <header style={{ backgroundColor: "red" }}>
        <h2>Header Marketting</h2>
      </header>
      {children}
      <footer style={{ backgroundColor: "pink" }}>
        <h2>Footer Marketting</h2>
      </footer>
    </>
  );
}
