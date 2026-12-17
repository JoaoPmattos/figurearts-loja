// ==========================================
// DADOS DA LOJA
// ==========================================

// Número de WhatsApp do atendimento (formato internacional, só números)
const STORE = {
    whatsapp: "5511999999999",
    email: "contato@figurearts.com.br",
    instagram: "https://instagram.com/",
    installments: 10,
    pixDiscount: 0.05
};

// badge: new | hot | preorder | sale | exclusive | last
const products = [
    {
        id: 1,
        name: "Iron Man - Model IV",
        line: "Iron Studios",
        franchise: "marvel",
        scale: "1/10",
        price: 2599.99,
        badge: "hot",
        rating: 4.9,
        reviews: 128,
        featured: true,
        images: [
            "https://m.media-amazon.com/images/I/612fwlNcZhS._AC_UF894,1000_QL80_.jpg",
            "https://m.media-amazon.com/images/I/61Vx2TWNlqS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61U9j1fPocS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61C8d6115RS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61K75tGyvTS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/51rtTrNXxUS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61cvTyuTPmS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61UE+XoP4LS._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61if0gGr09S._AC_SL1000_.jpg",
            "https://m.media-amazon.com/images/I/61tvhBYZXmS._AC_SL1000_.jpg"
        ]
    },
    {
        id: 2,
        name: "Estátua Darth Vader",
        line: "Star Wars · Mythos",
        franchise: "starwars",
        scale: "1/4",
        price: 8299.99,
        badge: "exclusive",
        rating: 5,
        reviews: 64,
        featured: true,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/7369142_1024x1024.jpg?v=1765823263",
            "https://ironstudios.com.br/cdn/shop/files/7369143_1024x1024.jpg?v=1765823263",
            "https://ironstudios.com.br/cdn/shop/files/7369144_1024x1024.jpg?v=1765823263",
            "https://ironstudios.com.br/cdn/shop/files/7369148_1024x1024.jpg?v=1765823263",
            "https://ironstudios.com.br/cdn/shop/files/7369141_1024x1024.jpg?v=1765823263",
            "https://ironstudios.com.br/cdn/shop/files/7369146_1024x1024.jpg?v=1765823263"
        ]
    },
    {
        id: 3,
        name: "Estátua Batman Trinity",
        line: "DC Comics · Legacy Replica",
        franchise: "dc",
        scale: "1/4",
        price: 7499.99,
        badge: "last",
        rating: 4.9,
        reviews: 41,
        featured: true,
        images: [
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130123_1024x1024.jpg?v=1779118691",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130135_1024x1024.jpg?v=1779118692",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130125_debd6c08-21e8-42b6-8ef3-b17226a29846_1024x1024.jpg?v=1779118692",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130126_1024x1024.jpg?v=1779118692",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130127_1024x1024.jpg?v=1779118692",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130124_50a4f23a-b65f-4091-abd5-bc621442778f_1024x1024.jpg?v=1779118691",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130128_1024x1024.jpg?v=1779118691"
        ]
    },
    {
        id: 4,
        name: "Estátua Spider-Man Classic",
        line: "Gamerverse",
        franchise: "marvel",
        scale: "1/10",
        price: 2699.99,
        badge: "new",
        rating: 4.8,
        reviews: 97,
        featured: true,
        images: [
            "https://www.sideshow.com/cdn-cgi/image/quality=90,f=auto/https://www.sideshow.com/storage/product-images/912902/spider-man_marvel_gallery_655409babf370.jpg",
            "https://ironstudios.com.br/cdn/shop/files/6898429_4dadc766-397b-4ab7-905c-b3181a093327_1024x1024.png?v=1767632863"
        ]
    },
    {
        id: 5,
        name: "Wolverine - Infinity Gauntlet Diorama",
        line: "Iron Studios · BDS",
        franchise: "marvel",
        scale: "1/10",
        price: 2899.99,
        badge: "preorder",
        rating: 5,
        reviews: 23,
        featured: true,
        images: [
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638610_1024x1024.jpg?v=1789671581",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638611_1024x1024.jpg?v=1789671582",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638612_1024x1024.jpg?v=1789671582",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638622_1024x1024.jpg?v=1789671581",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638623_1024x1024.jpg?v=1789671582",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638624_1024x1024.jpg?v=1789671582",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11638682_1024x1024.jpg?v=1789671582"
        ]
    },
    {
        id: 6,
        name: "Estátua Magneto - Avengers: Doomsday",
        line: "Iron Studios · Legacy Replica",
        franchise: "marvel",
        scale: "1/4",
        price: 8999.99,
        badge: "preorder",
        rating: 5,
        reviews: 37,
        featured: true,
        images: [
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930217_327ad655-1669-44ab-8911-cdcc7300de64_1024x1024.jpg?v=1790951140",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930219_5b897860-ce16-46fa-8c3e-85e521bf547a_1024x1024.jpg?v=1790951141",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930215_be1013e4-9902-45b3-b943-9529936bbe72_1024x1024.jpg?v=1790951140",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930212_bdf6026f-0793-4d95-8390-ef0de8b66e84_1024x1024.jpg?v=1790951140",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930210_c76e7501-8437-48ce-8970-955aeb414008_1024x1024.jpg?v=1790951141",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930211_dfab6e97-0ee8-49de-9f60-bec4f00ac14f_1024x1024.jpg?v=1790951140",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11930213_7dcc84bc-517e-4c8a-b472-798afd2b53cb_1024x1024.jpg?v=1790951141"
        ]
    },
    {
        id: 7,
        name: "Estátua Thor - Avengers: Doomsday",
        line: "Iron Studios · BDS",
        franchise: "marvel",
        scale: "1/10",
        price: 1899.99,
        badge: "new",
        rating: 4.8,
        reviews: 52,
        featured: true,
        images: [
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209136_1024x1024.jpg?v=1786715125",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209148_1024x1024.jpg?v=1786715125",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209139_1024x1024.jpg?v=1786715125",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209141_1024x1024.jpg?v=1786715125",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209153_1024x1024.jpg?v=1786715125",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209149_1024x1024.jpg?v=1786715125",
            "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/11209152_1024x1024.jpg?v=1786715125"
        ]
    },
    {
        id: 8,
        name: "Estátua Venom",
        line: "Spider-Man vs Villains",
        franchise: "marvel",
        scale: "1/10",
        price: 15099.99,
        oldPrice: 16799.99,
        badge: "sale",
        rating: 4.9,
        reviews: 76,
        featured: true,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/090710_2_832142df-5934-4764-a235-d844393e1a17_1024x1024.jpg?v=1753848739",
            "https://ironstudios.com.br/cdn/shop/files/090710_3_183d7b12-2807-495d-aafa-07928ee02735_1024x1024.jpg?v=1753848740",
            "https://ironstudios.com.br/cdn/shop/files/090710_4_1024x1024.jpg?v=1753848739",
            "https://ironstudios.com.br/cdn/shop/files/090710_5_1024x1024.jpg?v=1753848740",
            "https://ironstudios.com.br/cdn/shop/files/090710_6_1024x1024.jpg?v=1753848739",
            "https://ironstudios.com.br/cdn/shop/files/090710_7_21b71f45-c669-4e63-bfcf-39855dab0206_1024x1024.jpg?v=1753848739",
            "https://ironstudios.com.br/cdn/shop/files/090710_8_e6879800-e2ad-478b-9464-b5b61219198a_1024x1024.jpg?v=1753848739",
            "https://ironstudios.com.br/cdn/shop/files/090710_10_1024x1024.jpg?v=1753848740",
            "https://ironstudios.com.br/cdn/shop/files/090710_13_1024x1024.jpg?v=1753848739"
        ]
    },
    {
        id: 9,
        name: "Estátua Duende Verde",
        line: "Spider-Man vs Villains",
        franchise: "marvel",
        scale: "1/10",
        price: 16999.99,
        badge: "new",
        rating: 5,
        reviews: 18,
        featured: false,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/090970_2_424d032e-9580-4a7d-a169-c3d0502540b3_1024x1024.jpg?v=1757559045",
            "https://ironstudios.com.br/cdn/shop/files/090970_3_b144cc6d-9398-42b9-9432-2affdafe178b_1024x1024.jpg?v=1757559046",
            "https://ironstudios.com.br/cdn/shop/files/090970_4_c8e7be25-ae00-4717-8bba-16f807806905_1024x1024.jpg?v=1757559045",
            "https://ironstudios.com.br/cdn/shop/files/090970_5_894b8767-ab32-4b9a-9499-904a55dd7514_1024x1024.jpg?v=1757559046",
            "https://ironstudios.com.br/cdn/shop/files/090970_6_9093d511-0b11-4755-ae14-fdef29e04876_1024x1024.jpg?v=1757559046",
            "https://ironstudios.com.br/cdn/shop/files/090970_8_dcdb4d58-6dc6-4c08-a2e1-160863a071d6_1024x1024.jpg?v=1757559046"
        ]
    },
    {
        id: 10,
        name: "Estátua Mistério",
        line: "Spider-Man vs Villains",
        franchise: "marvel",
        scale: "1/10",
        price: 15999.99,
        badge: null,
        rating: 4.7,
        reviews: 29,
        featured: false,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/090874_2_1024x1024.jpg?v=1753715660",
            "https://ironstudios.com.br/cdn/shop/files/090874_3_1024x1024.jpg?v=1753715660",
            "https://ironstudios.com.br/cdn/shop/files/090874_4_1024x1024.jpg?v=1753715660",
            "https://ironstudios.com.br/cdn/shop/files/090874_5_1024x1024.jpg?v=1753715659",
            "https://ironstudios.com.br/cdn/shop/files/090874_6_1024x1024.jpg?v=1753715659",
            "https://ironstudios.com.br/cdn/shop/files/090874_7_1024x1024.jpg?v=1753715660"
        ]
    },
    {
        id: 11,
        name: "Estátua Rhino",
        line: "Spider-Man vs Villains",
        franchise: "marvel",
        scale: "1/10",
        price: 14999.99,
        badge: "exclusive",
        rating: 4.9,
        reviews: 33,
        featured: false,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/090935_3_1024x1024.jpg?v=1754167181",
            "https://ironstudios.com.br/cdn/shop/files/090935_4_1024x1024.jpg?v=1754167181",
            "https://ironstudios.com.br/cdn/shop/files/090935_5_381a741e-4542-4344-a104-788012f1f5b9_1024x1024.jpg?v=1754167181",
            "https://ironstudios.com.br/cdn/shop/files/090935_6_1024x1024.jpg?v=1754167182",
            "https://ironstudios.com.br/cdn/shop/files/090935_7_0ef83f9e-d7ce-4054-952f-1e5b8e28fe89_1024x1024.jpg?v=1754167181",
            "https://ironstudios.com.br/cdn/shop/files/090935_8_1024x1024.jpg?v=1754167181"
        ]
    },
    {
        id: 12,
        name: "Estátua Lizard",
        line: "Spider-Man vs Villains",
        franchise: "marvel",
        scale: "1/10",
        price: 10199.99,
        oldPrice: 11499.99,
        badge: "sale",
        rating: 4.8,
        reviews: 21,
        featured: false,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/090837_2_1024x1024.jpg?v=1757563070",
            "https://ironstudios.com.br/cdn/shop/files/090837_3_6f530698-7082-4f36-a489-104297e8d498_1024x1024.jpg?v=1757563071",
            "https://ironstudios.com.br/cdn/shop/files/090837_4_1024x1024.jpg?v=1757563070",
            "https://ironstudios.com.br/cdn/shop/files/090837_5_1024x1024.jpg?v=1757563071",
            "https://ironstudios.com.br/cdn/shop/files/090837_12_faa93a46-4958-422c-8f99-2086e755d13a_1024x1024.jpg?v=1757563071",
            "https://ironstudios.com.br/cdn/shop/files/090837_13_1024x1024.jpg?v=1757563071"
        ]
    },
    {
        id: 13,
        name: "Estátua Doctor Octopus",
        line: "Iron Studios · BDS",
        franchise: "marvel",
        scale: "1/10",
        price: 13199.99,
        badge: null,
        rating: 4.9,
        reviews: 45,
        featured: false,
        images: [
            "https://ironstudios.com.br/cdn/shop/files/090819_2_1024x1024.jpg?v=1754160657",
            "https://ironstudios.com.br/cdn/shop/files/090819_3_1024x1024.jpg?v=1754160657",
            "https://ironstudios.com.br/cdn/shop/files/090819_4_b834f4d3-a154-46c9-b1a7-5c1a962779cf_1024x1024.jpg?v=1754160657",
            "https://ironstudios.com.br/cdn/shop/files/090819_5_1024x1024.jpg?v=1754160657",
            "https://ironstudios.com.br/cdn/shop/files/090819_12_5209e56b-6b77-4200-af02-e027841f80a7_1024x1024.jpg?v=1754160657",
            "https://ironstudios.com.br/cdn/shop/files/090819_13_1024x1024.jpg?v=1754160658"
        ]
    }
];

const BADGES = {
    new: "Novo",
    hot: "Mais vendido",
    preorder: "Pré-venda",
    sale: "Oferta",
    exclusive: "Exclusivo",
    last: "Últimas unidades"
};

const FRANCHISES = {
    marvel: "Marvel",
    dc: "DC Comics",
    starwars: "Star Wars",
    anime: "Anime"
};

const heroSlides = [
    {
        image: "https://www.sideshow.com/wp/wp-content/uploads/2020/05/Wolverine-Bust-Theater-1.jpg",
        tag: "Infinity Gauntlet · BDS 1/10",
        title: "Wolverine <span>em pré-venda</span>",
        text: "Diorama pintado à mão e lote numerado. Reserve o seu com apenas 20% de entrada."
    },
    {
        image: "https://ironstudios.com.br/cdn/shop/files/7369142_1024x1024.jpg?v=1765823263",
        tag: "Star Wars · Mythos 1/4",
        title: "A arte <span>em escala</span>",
        text: "Modelos exclusivos feitos à mão para colecionadores exigentes. Originais e com certificado."
    },
    {
        image: "https://cdn.shopify.com/s/files/1/0911/3056/0819/files/7130123_1024x1024.jpg?v=1779118691",
        tag: "DC Comics · Legacy 1/4",
        title: "Lendas que <span>ganham vida</span>",
        text: "As maiores franquias do universo geek, com entrega segura para todo o Brasil."
    }
];
