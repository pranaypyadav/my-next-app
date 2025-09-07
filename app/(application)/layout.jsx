

export default function RootLayout({
  children,
}) {
  return (
    <
      >
      <header style={{ backgroundColor: "red" }}>
        <h2>Header Application</h2>
      </header>
      {children}
      <footer style={{ backgroundColor: "green" }}>
        <h2>Footer Application</h2>
      </footer>
    </>
  );
}
