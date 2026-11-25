function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
      <main className="flex-1">{children}</main>
    </div>
  )
}

export default MainLayout
