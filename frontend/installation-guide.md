# Panduan Instalasi Product Grid CMS Block

## Langkah-langkah Instalasi di Magento

### 1. Persiapan File
Upload semua file ke direktori Magento Anda dengan struktur berikut:
```
app/code/Vendor/ProductGrid/
├── Block/
│   └── ProductGrid.php
├── etc/
│   └── widget.xml
├── view/frontend/
│   ├── templates/
│   │   └── product-grid.phtml
│   ├── web/
│   │   ├── css/
│   │   │   └── product-grid.css
│   │   └── js/
│   │       └── product-grid.js
└── registration.php
```

### 2. Buat File registration.php
Buat file `app/code/Vendor/ProductGrid/registration.php`:
```php
<?php
\Magento\Framework\Component\ComponentRegistrar::register(
    \Magento\Framework\Component\ComponentRegistrar::MODULE,
    'Vendor_ProductGrid',
    __DIR__
);
```

### 3. Buat File module.xml
Buat file `app/code/Vendor/ProductGrid/etc/module.xml`:
```xml
<?xml version="1.0"?>
<config xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
        xsi:noNamespaceSchemaLocation="urn:magento:framework:Module/etc/module.xsd">
    <module name="Vendor_ProductGrid" setup_version="1.0.0">
        <sequence>
            <module name="Magento_Catalog"/>
            <module name="Magento_Widget"/>
        </sequence>
    </module>
</config>
```

### 4. Aktifkan Module
Jalankan perintah berikut di terminal:
```bash
php bin/magento module:enable Vendor_ProductGrid
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy
php bin/magento cache:flush
```

## Cara Menggunakan

### Metode 1: Sebagai Widget
1. Login ke Magento Admin Panel
2. Pergi ke **Content > Elements > Widgets**
3. Klik **Add Widget**
4. Pilih **Type**: "Product Grid CMS Block"
5. Pilih **Design Theme** dan klik **Continue**
6. Atur **Widget Title** dan **Assign to Store Views**
7. Di tab **Widget Options**:
   - Pilih **Category** yang ingin ditampilkan
   - Atur **Number of Products** (default: 12)
   - Pilih **Grid Columns** (2-6 kolom)
   - Atur opsi lainnya sesuai kebutuhan
8. Di tab **Storefront Properties**, pilih di mana widget akan ditampilkan
9. Klik **Save**

### Metode 2: Sebagai CMS Block
1. Pergi ke **Content > Elements > Blocks**
2. Klik **Add New Block**
3. Isi **Block Title** dan **Identifier**
4. Di **Content**, masukkan kode berikut:
```html
{{widget type="Vendor\ProductGrid\Block\ProductGrid" 
         category_id="2" 
         product_limit="12" 
         grid_columns="4" 
         template="template/product-grid.phtml"}}
```
5. Klik **Save**

### Metode 3: Langsung di Template
Tambahkan kode berikut di file template (.phtml):
```php
<?php echo $this->getLayout()
    ->createBlock('Vendor\ProductGrid\Block\ProductGrid')
    ->setData('category_id', 2)
    ->setData('product_limit', 12)
    ->setData('grid_columns', 4)
    ->setTemplate('template/product-grid.phtml')
    ->toHtml(); ?>
```

## Kustomisasi

### Mengubah Styling
Edit file `css/product-grid.css` untuk mengubah tampilan:
- Warna tema
- Ukuran font
- Spacing dan layout
- Animasi hover

### Menambah Fitur JavaScript
Edit file `js/product-grid.js` untuk menambah:
- Efek animasi
- AJAX loading
- Filter produk
- Carousel mode

### Mengubah Template
Edit file `template/product-grid.phtml` untuk:
- Mengubah struktur HTML
- Menambah informasi produk
- Mengubah layout grid

## Troubleshooting

### Module Tidak Muncul
- Pastikan file registration.php dan module.xml sudah benar
- Jalankan `php bin/magento module:status` untuk cek status
- Clear cache dengan `php bin/magento cache:flush`

### Widget Tidak Tampil
- Cek apakah kategori memiliki produk
- Pastikan produk dalam status "Enabled"
- Cek visibility produk (harus "Catalog, Search" atau "Catalog")

### Styling Tidak Muncul
- Jalankan `php bin/magento setup:static-content:deploy`
- Clear browser cache
- Cek apakah file CSS ter-load di browser

### JavaScript Error
- Cek console browser untuk error
- Pastikan jQuery dan Magento JS library ter-load
- Verify file path JavaScript sudah benar

## Fitur yang Tersedia

✅ **Responsive Grid Layout** - Otomatis menyesuaikan kolom berdasarkan ukuran layar
✅ **Add to Cart** - Tombol langsung tambah ke keranjang
✅ **Special Price Display** - Menampilkan harga diskon dengan badge
✅ **Lazy Loading** - Gambar dimuat saat diperlukan
✅ **Hover Effects** - Animasi saat hover produk
✅ **Empty State** - Pesan ketika tidak ada produk
✅ **View All Link** - Link ke halaman kategori
✅ **Configurable Options** - Banyak opsi kustomisasi
✅ **SEO Friendly** - Struktur HTML yang baik
✅ **Performance Optimized** - Loading cepat dan efisien

## Support

Jika mengalami masalah, cek:
1. Log Magento di `var/log/`
2. Browser console untuk JavaScript error
3. Network tab untuk AJAX request
4. Magento system requirements
