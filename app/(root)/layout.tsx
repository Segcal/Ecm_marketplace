import Header from "./components/Header";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <main >
        <Header />
        {children}
      </main>
    </section>
  );
}
