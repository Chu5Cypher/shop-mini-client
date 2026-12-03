export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
};

export const products: Product[] = [
  { id: 1, name: "RTX-3070", price: 150000, image: "/images/rtx5090.jpg", category: "Linh kiện", stock: 12 },
  { id: 2, name: "Bàn phím AULA-F75", price: 420000, image: "/images/aulaf75.jpg", category: "Điện tử", stock: 5 },
  { id: 3, name: "Tai nghe Bluetooth", price: 690000, image: "/images/headphone-bluetooth.jpg", category: "Điện tử", stock: 0 },
  { id: 4, name: "Card Wifi6E", price: 185000, image: "/images/cardwifi.jpg", category: "Linh kiện", stock: 20 },
  { id: 5, name: "Intel-core i7", price: 550000, image: "/images/intel-corei7.jpg", category: "Linh kiện", stock: 8 },
  { id: 6, name: "Chuột không dây", price: 245000, image: "/images/chuotkhongday.jpg", category: "Điện tử", stock: 15 },

  // 10 sản phẩm bổ sung (id 7 -> 16)
  {
    id: 7,
    name: "RAM DDR4 16GB 3200MHz",
    price: 890000,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80",
    category: "Linh kiện",
    stock: 18,
  },
  {
    id: 8,
    name: "SSD NVMe M.2 1TB Gen4",
    price: 1650000,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
    category: "Linh kiện",
    stock: 9,
  },
  {
    id: 9,
    name: "Mainboard B760M DDR4",
    price: 2790000,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    category: "Linh kiện",
    stock: 0,
  },
  {
    id: 10,
    name: "Nguồn máy tính PSU 650W 80 Plus",
    price: 1120000,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
    category: "Linh kiện",
    stock: 7,
  },
  {
    id: 11,
    name: "Tản nhiệt khí CPU tháp đôi ARGB",
    price: 640000,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=80",
    category: "Linh kiện",
    stock: 14,
  },
  {
    id: 12,
    name: "Vỏ case máy tính kính cường lực",
    price: 980000,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=800&q=80",
    category: "Linh kiện",
    stock: 4,
  },
  {
    id: 13,
    name: "Lót chuột Gaming cỡ lớn 90x40cm",
    price: 165000,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
    category: "Phụ kiện",
    stock: 25,
  },
  {
    id: 14,
    name: "Hub chuyển đổi USB-C 7-in-1",
    price: 490000,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80",
    category: "Phụ kiện",
    stock: 11,
  },
  {
    id: 15,
    name: "Giá đỡ laptop nhôm gấp gọn",
    price: 230000,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    category: "Phụ kiện",
    stock: 0,
  },
  {
    id: 16,
    name: "Webcam Full HD 1080p có mic",
    price: 580000,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    category: "Phụ kiện",
    stock: 16,
  },
];