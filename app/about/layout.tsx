export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <header>Sou um Header</header>
        <p>{children}</p>
    <footer>Sou um </footer>
    </>
    );
}