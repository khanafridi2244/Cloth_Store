<Routes>
  <Route path="/admin/login" element={<AdminLogin />} />

  <Route
    path="/admin/dashboard"
    element={
      <ProtectedRoute>
        <AdminDashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/admin/add"
    element={
      <ProtectedRoute>
        <AdminAddProduct />
      </ProtectedRoute>
    }
  />

  <Route
    path="/admin/edit/:id"
    element={
      <ProtectedRoute>
        <AdminEditProduct />
      </ProtectedRoute>
    }
  />

  <Route
    path="/*"
    element={
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/colors/:id" element={<ProductColors />} />
            <Route path="/product/:id/color/:colorIndex" element={<ProductDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    }
  />
</Routes>