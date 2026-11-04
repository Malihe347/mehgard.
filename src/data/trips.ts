export interface Trip {
  id: string
  title: string
  location: string
  duration: string
  price: string
  rating: number
  imageUrl: string
  tag?: string
}

export const FEATURED_TRIPS: Trip[] = [
  {
    id: '1',
    title: 'سفر به ییلاقات مه‌آلود اولسبلنگاه و ماسال',
    location: 'گیلان، ماسال',
    duration: '3 Days / 2 Nights',
    price: '3,850,000 Toman',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    tag: 'Popular',
  },
  {
    id: '2',
    title: 'پیمایش جنگل‌های هیرکانی و آبشار ویسادار',
    location: 'گیلان، پره‌سر',
    duration: '2 Days / 1 Night',
    price: '2,400,000 Toman',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    tag: 'Nature',
  },
  {
    id: '3',
    title: 'کمپینگ در ساحل گیسوم و جاده رویایی اسالم به خلخال',
    location: 'گیلان، تالش',
    duration: '4 Days / 3 Nights',
    price: '4,900,000 Toman',
    rating: 4.95,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    tag: 'Special Offer',
  },
]
