function App() {
  return (
    <div>
      {/* Header */}
      <header>
        <h1>Shop Online</h1>
        <nav>
          <a href="#">Trang chủ</a>
          <a href="#">Sản phẩm</a>
          <a href="#">Liên hệ</a>
        </nav>
      </header>

      {/* Banner */}
      <section>
        <h2>Sale 50%</h2>
        <p>Mua ngay kẻo lỡ!</p>
      </section>

      {/* Sản phẩm */}
      <section className="products">
        <div className="card">
          <img src="https://via.placeholder.com/150" />
          <h3>Áo thun</h3>
          <p>150.000đ</p>
          <button>Mua</button>
        </div>

        <div className="card">
          <img src="https://via.placeholder.com/150" />
          <h3>Quần jeans</h3>
          <p>300.000đ</p>
          <button>Mua</button>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Shop Online</p>
      </footer>
    </div>
  );
}

export default App;