import ringImg from '@/assets/images/ring.png';
import necklaceImg from '@/assets/images/necklace.png';
import earringsImg from '@/assets/images/earrings.png';
import braceletImg from '@/assets/images/bracelet.png';
import pendantImg from '@/assets/images/pendant.png';
import bridalImg from '@/assets/images/bridal.png';
import gallery1Img from '@/assets/images/gallery1.png';
import gallery2Img from '@/assets/images/gallery2.png';
import gallery3Img from '@/assets/images/gallery3.png';
import gallery4Img from '@/assets/images/gallery4.png';

export const products = [
  {
    id: 1,
    name: "Pink Diamond Ring",
    price: 2999,
    image: ringImg,
    category: "Rings",
    rating: 5.0,
    reviews: 124,
    discount: 10,
    isFeatured: true,
  },
  {
    id: 2,
    name: "Rose Gold Necklace",
    price: 4999,
    image: necklaceImg,
    category: "Necklaces",
    rating: 4.9,
    reviews: 89,
    discount: 0,
    isFeatured: true,
  },
  {
    id: 3,
    name: "Luxury Pearl Earrings",
    price: 1999,
    image: earringsImg,
    category: "Earrings",
    rating: 4.8,
    reviews: 210,
    discount: 15,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Royal Pink Bracelet",
    price: 3499,
    image: braceletImg,
    category: "Bracelets",
    rating: 4.9,
    reviews: 67,
    discount: 0,
    isFeatured: true,
  },
  {
    id: 5,
    name: "Crystal Pendant Set",
    price: 5999,
    image: pendantImg,
    category: "Pendants",
    rating: 5.0,
    reviews: 156,
    discount: 20,
    isFeatured: false,
  },
  {
    id: 6,
    name: "Queen Bridal Set",
    price: 9999,
    image: bridalImg,
    category: "Bridal",
    rating: 5.0,
    reviews: 342,
    discount: 25,
    isFeatured: false,
  }
];

export const galleryImages = [
  gallery1Img,
  gallery2Img,
  gallery3Img,
  gallery4Img,
  ringImg,
  necklaceImg
];

export const testimonials = [
  {
    id: 1,
    name: "Eleanor Vance",
    role: "Collector",
    content: "The Pink Diamond Ring is a masterpiece. PinkGem Studio captures true luxury in every facet.",
    rating: 5,
  },
  {
    id: 2,
    name: "Isabella Thorne",
    role: "Fashion Director",
    content: "I wore the Queen Bridal Set to the Gala. Breathtaking doesn't even begin to cover it.",
    rating: 5,
  },
  {
    id: 3,
    name: "Victoria Sterling",
    role: "Client",
    content: "Unparalleled craftsmanship. The Rose Gold Necklace feels alive against the skin.",
    rating: 5,
  }
];
