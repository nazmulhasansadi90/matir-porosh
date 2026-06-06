import dotenv from 'dotenv';
import connectDB from './config/db';
import Product from './models/Product';

dotenv.config();

// Themed placeholder generator (used for any unreliable / missing image URL).
// Uses an inline SVG data URI so Bangla text renders via the browser's system
// fonts (placehold.co / similar services don't include a Bangla font, so Bangla
// characters there appear as boxes).
const ph = (name: string) => {
  const safe = name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">` +
    `<rect width="600" height="450" fill="#F5E6D3"/>` +
    `<text x="50%" y="50%" font-family="'Noto Sans Bengali','Hind Siliguri','SolaimanLipi','Kalpurush','Segoe UI',Arial,sans-serif" font-size="34" font-weight="600" fill="#8B4513" text-anchor="middle" dominant-baseline="middle">${safe}</text>` +
    `</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// URLs known to be unreliable as direct <img src> targets:
//  - Google image-search thumbnails (encrypted-tbn0.gstatic.com) — referer-locked
//  - Social pages (facebook.com/...) — not actual image files
//  - Local /images/* paths that don't ship with the client public folder
const isUnreliableImage = (url?: string) => {
  if (!url) return true;
  return (
    url.includes('encrypted-tbn0.gstatic.com') ||
    url.includes('facebook.com') ||
    url.startsWith('/images/')
  );
};

const products = [
  // Kitchen (রান্নাঘর)
  {
    name: 'মাটির হাঁড়ি (বড়)',
    price: 350,
    originalPrice: 450,
    category: 'kitchen',
    description: 'ঐতিহ্যবাহী বড় মাটির হাঁড়ি, রান্নায় প্রাকৃতিক স্বাদ আনে।',
    featured: true,
    discount: 22,
    image: 'https://www.facebook.com/matirharibd/'
  },
  {
    name: 'মাটির পাতিল',
    price: 280,
    originalPrice: 350,
    category: 'kitchen',
    description: 'ভাত ও তরকারি রান্নার জন্য উপযুক্ত মাটির পাতিল।',
    featured: true,
    discount: 20,
    image: 'https://lalchal.com/wp-content/uploads/2024/12/Patil.-2-e1735073368732.png'
  },
  {
    name: 'মাটির সরা',
    price: 150,
    category: 'kitchen',
    description: 'দই ও মিষ্টি রাখার জন্য মাটির সরা।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe2SsO24F2cZcRMhgXG8qhr8dLVhq7Yi9r8Q&s'
  },
  {
    name: 'মাটির কলসি',
    price: 200,
    originalPrice: 250,
    category: 'kitchen',
    description: 'পানি ঠান্ডা রাখার জন্য ঐতিহ্যবাহী মাটির কলসি।',
    discount: 20,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgws4nvbioQ7NkJEU53ph42jc-kIqUBs3JGg&s'
  },
  {
    name: 'মাটির চায়ের কাপ সেট',
    price: 320,
    category: 'kitchen',
    description: '৬ পিস মাটির চায়ের কাপ সেট।',
    isNewArrival: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuzsnlaDbrd5BGU5mV5GlsbSrs6nsx3erIpg&s'
  },
  {
    name: 'মাটির তাওয়া',
    price: 180,
    category: 'kitchen',
    description: 'রুটি ও পরোটা তৈরির জন্য মাটির তাওয়া।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTntOto3APeBLf-b44QYftQXGZ3nthOdNdivQ&s'
  },

  // Decor (ঘর সাজানো)
  {
    name: 'মাটির ফুলদানি (আধুনিক)',
    price: 450,
    originalPrice: 550,
    category: 'decor',
    description: 'আধুনিক ডিজাইনের মাটির ফুলদানি।',
    featured: true,
    discount: 18,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrH0l3db5_7dlgsDPzmWnsBA1Dx7JDAV1GWw&s'
  },
  {
    name: 'মাটির শোপিস - পাখি',
    price: 380,
    category: 'decor',
    description: 'হাতে তৈরি মাটির পাখি শোপিস।',
    featured: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCDEwfhlD5AbA1En6A6guVts12cvqsb_JF8Q&s'
  },
  {
    name: 'মাটির ওয়াল হ্যাঙ্গিং',
    price: 500,
    originalPrice: 600,
    category: 'decor',
    description: 'দেয়ালে সাজানোর জন্য সুন্দর মাটির ওয়াল হ্যাঙ্গিং।',
    discount: 17,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkAY38yPwTNcS5IxIGanrD0JTZ70FtqlWU1g&s'
  },
  {
    name: 'মাটির টেবিল ল্যাম্প বেজ',
    price: 420,
    category: 'decor',
    description: 'টেবিল ল্যাম্পের জন্য মাটির বেজ।',
    isNewArrival: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLGgysH2clMCqEwWe3FaPiTdLLWxxTymGPuw&s'
  },

  // Garden (বাগান)
  {
    name: 'মাটির ফুলের টব (বড়)',
    price: 250,
    originalPrice: 300,
    category: 'garden',
    description: 'বড় সাইজের মাটির ফুলের টব।',
    featured: true,
    discount: 17,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR52eYfQNhEdB7F9yWQbDZNOmCzTabXtZU40A&s'
  },
  {
    name: 'মাটির ফুলের টব (ছোট)',
    price: 120,
    category: 'garden',
    description: 'ছোট সাইজের মাটির ফুলের টব।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR52eYfQNhEdB7F9yWQbDZNOmCzTabXtZU40A&s'
  },
  {
    name: 'মাটির হ্যাঙ্গিং পট',
    price: 180,
    category: 'garden',
    description: 'বারান্দায় ঝোলানোর জন্য মাটির হ্যাঙ্গিং পট।',
    isNewArrival: true,
    image: 'https://villagedecor.in/cdn/shop/files/DSC04071_1.jpg?v=1746593942'
  },
  {
    name: 'মাটির বনসাই পট',
    price: 350,
    category: 'garden',
    description: 'বনসাই গাছের জন্য স্পেশাল মাটির পট।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnBdjPT1wLE7Gtmlukb9jIvLiw7u4Gl-8Gtw&s'
  },

  // Lighting (আলোকসজ্জা)
  {
    name: 'মাটির প্রদীপ সেট',
    price: 200,
    originalPrice: 250,
    category: 'lighting',
    description: '৫ পিস মাটির প্রদীপ সেট।',
    featured: true,
    discount: 20,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhCFH1mVjw4GNdvOhRQAl9dy_naeEyZlm9vw&s'
  },
  {
    name: 'মাটির মোমদান',
    price: 280,
    category: 'lighting',
    description: 'হাতে তৈরি মাটির মোমদান।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6uTkCfzs-cXpuJtyyDdWEGFkp-2S2GqvEqw&s'
  },
  {
    name: 'মাটির ল্যান্টার্ন',
    price: 450,
    category: 'lighting',
    description: 'বাগানে ও ঘরে ব্যবহারযোগ্য মাটির ল্যান্টার্ন।',
    isNewArrival: true,
    image: 'https://bholamritshilpa.com/wp-content/uploads/2021/01/136-1-1-300x300.png'
  },

  // Gifts (উপহার)
  {
    name: 'মাটির গিফট বক্স সেট',
    price: 650,
    originalPrice: 800,
    category: 'gifts',
    description: 'উপহারের জন্য মাটির পণ্যের বিশেষ সেট।',
    featured: true,
    discount: 19,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXrWTXFBJnkGhLxObMT2QWMOsG-zR0qY-JUQ&s'
  },
  {
    name: 'মাটির পেন হোল্ডার',
    price: 180,
    category: 'gifts',
    description: 'অফিস ডেস্কের জন্য মাটির পেন হোল্ডার।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnwDwbsaQhph-qEPjgcQhxvJWDtRYf1f6Vaw&s'
  },
  {
    name: 'মাটির কয়েন ব্যাংক',
    price: 150,
    category: 'gifts',
    description: 'শিশুদের জন্য মাটির কয়েন ব্যাংক।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh-cmy-yRaIAZUJ-kfWxbdIBfmB66iz9pqyw&s'
  },

  // Heritage (ঐতিহ্য)
  {
    name: 'পালের নৌকা (মাটি)',
    price: 550,
    category: 'heritage',
    description: 'ঐতিহ্যবাহী পালের নৌকার মাটির প্রতিকৃতি।',
    featured: true,
    image: '/images/paler-nouka.jpg'
  },
  {
    name: 'মাটির ঘোড়া',
    price: 400,
    category: 'heritage',
    description: 'বাংলার ঐতিহ্যবাহী মাটির ঘোড়া।',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI13PWjkmH_HFjo6vi98KPD5xgXHcVBD3GmQ&s'
  },
  {
    name: 'মাটির পুতুল সেট',
    price: 300,
    category: 'heritage',
    description: 'ঐতিহ্যবাহী মাটির পুতুল সেট।',
    isNewArrival: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRvcgWxLLO6ziBIkT83n0yzUsg6qMubpocoQ&s'
  },

  // New Collection (নতুন সংগ্রহ)
  {
    name: 'মিনিমালিস্ট ফুলদানি',
    price: 480,
    category: 'new',
    description: 'আধুনিক মিনিমালিস্ট ডিজাইনের ফুলদানি।',
    isNewArrival: true,
    featured: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdDowgCwk3Ck9jLAQgxPfd5qACb5LF7IcRkw&s'
  },
  {
    name: 'মাটির স্পাইস জার সেট',
    price: 350,
    category: 'new',
    description: 'মসলা রাখার জন্য মাটির জার সেট (৪ পিস)।',
    isNewArrival: true,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvMqVt-YIsDKUnqraSz2m0wpZuQ4vzEHi6JA&s'
  },
  {
    name: 'আর্টিস্টিক মাটির প্লেট',
    price: 280,
    category: 'new',
    description: 'শিল্পসম্মত ডিজাইনের মাটির প্লেট।',
    isNewArrival: true,
    image: 'https://static-01.daraz.com.bd/p/823041295ef371228a0a3bd65b08a634.jpg'
  }
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  পুরাতন পণ্য মুছে ফেলা হয়েছে');

    // Normalize images: swap unreliable / missing URLs for themed placeholders so
    // every product always has a visible image on the storefront.
    const normalized = products.map((p) => ({
      ...p,
      image: isUnreliableImage(p.image) ? ph(p.name) : p.image,
    }));

    // Insert products
    await Product.insertMany(normalized);
    console.log(`✅ ${normalized.length}টি পণ্য যোগ করা হয়েছে`);

    process.exit(0);
  } catch (error) {
    console.error('❌ সিড ত্রুটি:', error);
    process.exit(1);
  }
};

seedProducts();
