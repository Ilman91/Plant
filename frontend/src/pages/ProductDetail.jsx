import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, Droplets, Heart, Share2, Package } from 'lucide-react';
import { plants, categories } from '../mock';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { useToast } from '../hooks/use-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const plant = plants.find(p => p.id === parseInt(id));

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-green-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Produk tidak ditemukan</h2>
          <Link to="/catalog">
            <Button className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8">
              Kembali ke Katalog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const category = categories.find(c => c.id === plant.category);
  const relatedPlants = plants.filter(p => p.category === plant.category && p.id !== plant.id).slice(0, 3);

  const handleInquiry = () => {
    toast({
      title: "Terima kasih atas minat Anda!",
      description: `Anda tertarik dengan ${plant.name}. Untuk informasi lebih lanjut, silakan hubungi kami.`,
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50/20 to-white">
      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 py-6">
        <div className="max-w-7xl mx-auto px-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/catalog')}
            className="text-white hover:bg-white/10 rounded-full mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Katalog
          </Button>
          <div className="flex items-center gap-2 text-sm text-green-50">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/catalog" className="hover:text-white transition-colors">Katalog</Link>
            <span>/</span>
            <span className="text-white font-medium">{plant.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Image Section */}
          <div className="space-y-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <img 
                src={plant.image} 
                alt={plant.name}
                className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-6 right-6 flex gap-3">
                <Button 
                  size="icon" 
                  className="rounded-full bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 shadow-lg"
                  onClick={() => toast({ title: "Ditambahkan ke favorit!" })}
                >
                  <Heart className="w-5 h-5" />
                </Button>
                <Button 
                  size="icon" 
                  className="rounded-full bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 shadow-lg"
                  onClick={() => toast({ title: "Link berhasil disalin!" })}
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
              {plant.stock < 10 && (
                <Badge className="absolute bottom-6 left-6 bg-red-500 text-white px-4 py-2 text-base">
                  Stok Terbatas!
                </Badge>
              )}
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-8">
            <div>
              <Badge className="mb-4 bg-green-100 text-green-700 border-green-200 px-4 py-2 text-sm">
                {category?.name}
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 mb-4">{plant.name}</h1>
              <p className="text-xl text-gray-600 leading-relaxed">{plant.description}</p>
            </div>

            <Separator />

            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-5xl font-bold text-green-700">
                  Rp {plant.price.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Package className="w-4 h-4" />
                <span>Tersedia {plant.stock} unit</span>
              </div>
            </div>

            <div className="space-y-4">
              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-lg py-7 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                onClick={handleInquiry}
              >
                Tanyakan Produk Ini
              </Button>
              <p className="text-center text-sm text-gray-500">
                Hubungi kami untuk informasi pemesanan dan ketersediaan
              </p>
            </div>

            <Separator />

            {/* Care Instructions */}
            <Card className="border-0 shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Sun className="w-6 h-6 text-green-600" />
                  Panduan Perawatan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Sun className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Kebutuhan Cahaya & Air</h4>
                    <p className="text-gray-600 leading-relaxed">{plant.care}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Droplets className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Tips Tambahan</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Pastikan pot memiliki lubang drainase yang baik. Gunakan tanah yang sesuai dengan jenis tanaman.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        {relatedPlants.length > 0 && (
          <section className="mt-24">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Produk Terkait</h2>
              <p className="text-xl text-gray-600">Tanaman lain yang mungkin Anda suka</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPlants.map((relatedPlant) => (
                <Link key={relatedPlant.id} to={`/product/${relatedPlant.id}`}>
                  <Card className="group h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-white overflow-hidden">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={relatedPlant.image} 
                        alt={relatedPlant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl group-hover:text-green-600 transition-colors duration-300">
                        {relatedPlant.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-green-600">
                          Rp {relatedPlant.price.toLocaleString('id-ID')}
                        </span>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white rounded-full">
                          Detail
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
