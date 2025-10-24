// Mock data for plant e-commerce website

export const plants = [
  // Indoor Plants
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "indoor",
    price: 45000,
    image: "https://images.unsplash.com/photo-1502920795919-28eb72e07e2f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxpbmRvb3IlMjBwb3R0ZWQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDMzfDA&ixlib=rb-4.1.0&q=85",
    description: "Tanaman hias populer dengan daun besar yang berlubang indah. Sempurna untuk dekorasi interior modern.",
    care: "Cahaya sedang hingga terang, siram 1-2 kali seminggu",
    stock: 15
  },
  {
    id: 2,
    name: "Pothos Golden",
    category: "indoor",
    price: 35000,
    image: "https://images.unsplash.com/photo-1724960672866-304c6cc9b143?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxpbmRvb3IlMjBwb3R0ZWQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDMzfDA&ixlib=rb-4.1.0&q=85",
    description: "Tanaman merambat yang mudah dirawat dengan daun hijau keemasan. Ideal untuk pemula.",
    care: "Cahaya rendah hingga sedang, siram saat tanah kering",
    stock: 20
  },
  {
    id: 3,
    name: "Snake Plant",
    category: "indoor",
    price: 40000,
    image: "https://images.unsplash.com/photo-1618439465644-57ac56927075?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHw0fHxpbmRvb3IlMjBwb3R0ZWQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDMzfDA&ixlib=rb-4.1.0&q=85",
    description: "Tanaman dengan daya tahan tinggi, mampu menyerap racun di udara. Cocok untuk kamar tidur.",
    care: "Cahaya apapun, siram jarang (2 minggu sekali)",
    stock: 18
  },
  {
    id: 4,
    name: "Peace Lily",
    category: "indoor",
    price: 50000,
    image: "https://images.pexels.com/photos/4503261/pexels-photo-4503261.jpeg",
    description: "Tanaman pembersih udara dengan bunga putih elegan. Tumbuh baik di tempat teduh.",
    care: "Cahaya rendah, siram saat daun mulai layu",
    stock: 12
  },
  // Outdoor Plants
  {
    id: 5,
    name: "Bougainvillea",
    category: "outdoor",
    price: 65000,
    image: "https://images.unsplash.com/photo-1516952433527-aadd2edf8808?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxvdXRkb29yJTIwZ2FyZGVuJTIwcGxhbnRzfGVufDB8fHx8MTc2MTI3MzA0Mnww&ixlib=rb-4.1.0&q=85",
    description: "Tanaman berbunga lebat dengan warna cerah. Sempurna untuk taman atau pagar.",
    care: "Cahaya penuh, siram teratur 2-3 kali seminggu",
    stock: 10
  },
  {
    id: 6,
    name: "Lavender",
    category: "outdoor",
    price: 55000,
    image: "https://images.unsplash.com/photo-1585914210919-532b13126a86?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxvdXRkb29yJTIwZ2FyZGVuJTIwcGxhbnRzfGVufDB8fHx8MTc2MTI3MzA0Mnww&ixlib=rb-4.1.0&q=85",
    description: "Tanaman aromatik dengan bunga ungu yang menenangkan. Cocok untuk taman atau pot outdoor.",
    care: "Cahaya penuh, drainase baik, siram sedang",
    stock: 14
  },
  {
    id: 7,
    name: "Fern Garden",
    category: "outdoor",
    price: 48000,
    image: "https://images.pexels.com/photos/34409063/pexels-photo-34409063.jpeg",
    description: "Pakis hijau segar untuk area teduh taman. Memberikan kesan alami dan tropis.",
    care: "Cahaya teduh, kelembaban tinggi, siram sering",
    stock: 16
  },
  {
    id: 8,
    name: "Rose Bush",
    category: "outdoor",
    price: 75000,
    image: "https://images.pexels.com/photos/34411197/pexels-photo-34411197.jpeg",
    description: "Mawar taman klasik dengan bunga cantik. Menambah keindahan dan aroma di taman Anda.",
    care: "Cahaya penuh, siram teratur, pemupukan bulanan",
    stock: 8
  },
  // Succulents
  {
    id: 9,
    name: "Echeveria Collection",
    category: "succulent",
    price: 30000,
    image: "https://images.unsplash.com/photo-1621512367176-03782e847fa2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxzdWNjdWxlbnQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDQ3fDA&ixlib=rb-4.1.0&q=85",
    description: "Koleksi sukulen cantik dalam pot terakota. Perawatan mudah dan tahan lama.",
    care: "Cahaya terang, siram minimal 1 kali seminggu",
    stock: 25
  },
  {
    id: 10,
    name: "Mini Succulent Set",
    category: "succulent",
    price: 38000,
    image: "https://images.unsplash.com/photo-1621512366232-0b7b78983782?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHxzdWNjdWxlbnQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDQ3fDA&ixlib=rb-4.1.0&q=85",
    description: "Set sukulen mini dalam pot modern. Sempurna untuk meja kerja atau rak dekorasi.",
    care: "Cahaya tidak langsung, siram jarang",
    stock: 22
  },
  {
    id: 11,
    name: "Haworthia Mix",
    category: "succulent",
    price: 32000,
    image: "https://images.unsplash.com/photo-1623225174112-881b99a33145?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwzfHxzdWNjdWxlbnQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDQ3fDA&ixlib=rb-4.1.0&q=85",
    description: "Perpaduan unik varietas Haworthia dengan pola menarik. Tanaman meja yang menawan.",
    care: "Cahaya sedang, siram saat tanah benar-benar kering",
    stock: 20
  },
  {
    id: 12,
    name: "Aloe Vera",
    category: "succulent",
    price: 35000,
    image: "https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg",
    description: "Tanaman multifungsi dengan manfaat kesehatan. Mudah dirawat dan cepat berkembang.",
    care: "Cahaya terang, siram jarang, tanah berpasir",
    stock: 18
  }
];

export const categories = [
  {
    id: "indoor",
    name: "Tanaman Indoor",
    description: "Tanaman hias untuk dalam ruangan",
    icon: "home"
  },
  {
    id: "outdoor",
    name: "Tanaman Outdoor",
    description: "Tanaman untuk taman dan area terbuka",
    icon: "sun"
  },
  {
    id: "succulent",
    name: "Sukulen",
    description: "Tanaman kecil perawatan mudah",
    icon: "flower"
  }
];

export const featuredPlants = plants.filter(p => [1, 5, 9, 10].includes(p.id));
