import Header from "@/Components/Header";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen ">
      <Header />
      <div className="w-full max-w-xl flex justify-center px-4 py-8">
        {children}
      </div>
    </div>
  );
}
