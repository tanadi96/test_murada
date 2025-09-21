# Magento Product Grid CMS Block

## Deskripsi
Project ini adalah CMS Block untuk Magento yang menampilkan produk dari kategori tertentu dalam format grid. Setiap produk menampilkan:
- Nama produk
- Harga
- Tombol "Add to Cart"

## Struktur File
```
├── README.md                 # Dokumentasi project
├── template/
│   └── product-grid.phtml   # Template utama untuk menampilkan grid produk
├── css/
│   └── product-grid.css     # Styling untuk grid produk
├── js/
│   └── product-grid.js      # JavaScript untuk interaksi
├── Block/
│   └── ProductGrid.php      # PHP Class untuk logic backend
└── etc/
    └── widget.xml           # Konfigurasi widget Magento
```

## Cara Penggunaan
1. Upload semua file ke direktori Magento Anda
2. Buat CMS Block baru di Admin Panel
3. Gunakan template `product-grid.phtml`
4. Set category_id sesuai kategori yang ingin ditampilkan

## Fitur
- Responsive grid layout
- Support untuk special price
- Add to cart functionality
- Loading lazy untuk gambar
- Error handling untuk produk kosong

## Requirements
- Magento 2.x
- PHP 7.4+
- MySQL/MariaDB
