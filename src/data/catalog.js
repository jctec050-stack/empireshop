const imageBase = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image'

const getImage = (prompt, imageSize = 'portrait_4_3') =>
  `${imageBase}?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`

export const heroSlides = [
  {
    id: 1,
    eyebrow: 'Nueva coleccion premium',
    title: 'Perfumes que elevan la vitrina y la conversion.',
    description:
      'Fragancias de autor, presentacion elegante y una experiencia digital que mezcla lujo, tecnologia y confianza comercial.',
    ctaPrimary: 'Ver perfumes',
    ctaSecondary: 'Explorar catalogo',
    image: getImage(
      'luxury perfume bottle on polished black stone pedestal, cinematic warm gold lighting, premium retail atmosphere, blurred elegant background, highly realistic ecommerce hero banner',
      'landscape_16_9',
    ),
  },
  {
    id: 2,
    eyebrow: 'Tecnologia y regalos',
    title: 'Accesorios y electronica con presencia de marca.',
    description:
      'Combina productos aspiracionales con categorias de rotacion rapida en una home pensada para vender desde el primer vistazo.',
    ctaPrimary: 'Comprar destacados',
    ctaSecondary: 'Ver categorias',
    image: getImage(
      'premium retail setup with smartphone accessories, elegant perfume bottle, dark brushed metal surfaces, warm ambient spotlight, modern ecommerce banner, highly realistic',
      'landscape_16_9',
    ),
  },
]

export const heroAccessoryBanner = getImage(
  'clean white commercial banner for premium mobile accessories brand, large black hoco style logo centered, tagline we offer a wide range of premium accessories, realistic headphones smartphone earbuds speaker and grooming device arranged on both sides, crisp advertising composition, realistic ecommerce banner',
  'landscape_16_9',
)

export const highlights = [
  {
    id: 101,
    code: '327',
    name: 'Set Cosmetics Skin Mood',
    category: 'Perfume y cuidado',
    price: 27.99,
    originalPrice: 31.99,
    discount: 11,
    image: getImage(
      'premium skincare gift set on clean cream background, luxury retail photography, ecommerce product shot',
    ),
  },
  {
    id: 102,
    code: '1886',
    name: 'Yara Verde EDP 100ml',
    category: 'Perfumes arabes',
    price: 22.99,
    originalPrice: 28.99,
    discount: 21,
    image: getImage(
      'green luxury perfume bottle on rocky natural pedestal, dramatic premium product photography, ecommerce studio shot',
    ),
  },
  {
    id: 103,
    code: '657',
    name: 'Teriaq Gold EDP 100ml',
    category: 'Perfume premium',
    price: 24.99,
    originalPrice: 29.49,
    discount: 15,
    image: getImage(
      'golden luxury perfume bottle in warm beige studio, premium fragrance product photo, ecommerce',
    ),
  },
  {
    id: 104,
    code: '147',
    name: 'Crema Facial Vita A',
    category: 'Cuidado de la piel',
    price: 19.99,
    originalPrice: 27.99,
    discount: 28,
    image: getImage(
      'sleek blue cosmetic bottle on soft neutral background, premium skincare ecommerce photo',
    ),
  },
  {
    id: 105,
    code: '1883',
    name: 'Liquid Brun EDP 100ml',
    category: 'Perfumes intensos',
    price: 37.99,
    originalPrice: 41.99,
    discount: 9,
    image: getImage(
      'matte black luxury perfume bottle on dark reflective surface, dramatic studio lighting, premium ecommerce',
    ),
  },
]

export const promos = [
  {
    id: 201,
    code: '554',
    name: 'Mascara Capilar Karseell',
    category: 'Capilar',
    price: 6.99,
    originalPrice: 8.99,
    discount: 22,
    image: getImage(
      'premium hair mask jar in gold and red packaging, ecommerce product photo on light background',
    ),
  },
  {
    id: 202,
    code: '1886',
    name: 'Yara Rosa EDP 100ml',
    category: 'Perfume floral',
    price: 22.99,
    originalPrice: 28.99,
    discount: 21,
    image: getImage(
      'rose gold perfume bottle luxury product photo on soft blush backdrop, ecommerce studio style',
    ),
  },
  {
    id: 203,
    code: '457',
    name: 'Teriaq EDP 100ml',
    category: 'Perfume de nicho',
    price: 24.99,
    originalPrice: 34.99,
    discount: 29,
    image: getImage(
      'clear luxury perfume bottle with golden cap on warm minimal background, high end ecommerce photography',
    ),
  },
  {
    id: 204,
    code: '147',
    name: 'Retinal Soft Tight',
    category: 'Dermocosmetica',
    price: 19.99,
    originalPrice: 27.99,
    discount: 26,
    image: getImage(
      'modern skincare tubes in clean studio arrangement, minimal luxury ecommerce photo',
    ),
  },
  {
    id: 205,
    code: '1863',
    name: 'Auguce Liquid Brun',
    category: 'Perfume masculino',
    price: 37.99,
    originalPrice: 43.99,
    discount: 14,
    image: getImage(
      'amber perfume bottle with black dropper cap, premium cosmetic fragrance product shot',
    ),
  },
]

export const favorites = [
  {
    id: 301,
    code: '156',
    name: 'Auricular Carg Pro',
    category: 'Accesorios',
    price: 34,
    image: getImage(
      'white wireless earbuds case product photography, clean luxury ecommerce shot',
    ),
  },
  {
    id: 302,
    code: '422',
    name: 'Cable USB-C Fast Link',
    category: 'Tecnologia',
    price: 6,
    image: getImage(
      'premium usb c charging cable on white background, realistic ecommerce product photography',
    ),
  },
  {
    id: 303,
    code: '2879',
    name: 'Rassi Noir Pour Homme',
    category: 'Perfumes',
    price: 21.99,
    image: getImage(
      'luxury men perfume bottle with pale gold tones, premium retail studio photography',
    ),
  },
  {
    id: 304,
    code: '2384',
    name: 'Club de Nuit Intense',
    category: 'Perfumes masculinos',
    price: 34.99,
    image: getImage(
      'black square perfume bottle on elegant dark surface, premium fragrance ecommerce photography',
    ),
  },
  {
    id: 305,
    code: '721',
    name: 'Collagen Jelly Cream',
    category: 'Skincare',
    price: 30.99,
    image: getImage(
      'soft pink skincare jar luxury product photography on blush background, ecommerce shot',
    ),
  },
]

export const metrics = [
  { label: 'Categorias activas', value: '6+' },
  { label: 'Productos top para campaña', value: '15' },
  { label: 'Entrega visual de MVP', value: '48h' },
]

export const paymentMethods = ['Mastercard', 'QR', 'Visa', 'Tigo Money']
