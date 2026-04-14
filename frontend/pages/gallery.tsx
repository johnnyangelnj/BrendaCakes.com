import { useState, useEffect } from 'react';
import Head from 'next/head';
import api from '../lib/api';

interface GalleryItem {
  id: number;
  title: string;
  description?: string;
  image_url: string;
  category?: string;
}

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await api.get('/gallery');
      setItems(response.data);
    } catch (err) {
      console.error('Failed to load gallery', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Gallery - BrendaCakes</title>
      </Head>

      <div className="min-h-screen bg-cream">
        <div className="container mx-auto px-6 py-20">
          <h1 className="font-playfair text-5xl font-black text-center mb-4 bg-gradient-to-r from-candy-pink to-lavender bg-clip-text text-transparent">
            Our Creations
          </h1>
          <p className="text-center text-gray-600 mb-12 italic">A taste of the magic we create</p>

          {loading ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-candy-pink mx-auto"></div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Gallery coming soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item.id} className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition">
                  <img 
                    src={item.image_url} 
                    alt={item.title} 
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                    <div className="text-white">
                      <h3 className="font-playfair font-bold text-lg">{item.title}</h3>
                      {item.description && <p className="text-sm">{item.description}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
