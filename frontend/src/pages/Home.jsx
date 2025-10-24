import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sun, Droplets } from 'lucide-react';
import { featuredPlants } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1563419837758-e48ef1b731dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxpbmRvb3IlMjBwb3R0ZWQlMjBwbGFudHN8ZW58MHx8fHwxNzYxMjczMDMzfDA&ixlib=rb-4.1.0&q=85')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 via-green-800/85 to-white/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full mb-8 shadow-lg">
            <Leaf className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">Koleksi Tanaman Pilihan</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hijaukan Ruang Anda<br />
            <span className="bg-gradient-to-r from-green-200 to-white bg-clip-text text-transparent">
              Dengan Tanaman Indah
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-green-50 mb-12 max-w-3xl mx-auto leading-relaxed">
            Temukan koleksi tanaman hias terbaik untuk mempercantik rumah dan taman Anda. 
            Dari tanaman indoor hingga outdoor, semua ada di sini.
          </p>
          
          <Link to="/catalog">
            <Button size="lg" className="bg-white text-green-800 hover:bg-green-50 text-lg px-10 py-7 rounded-full shadow-2xl hover:shadow-green-200/50 transition-all duration-300 hover:scale-105">
              Jelajahi Koleksi
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-b from-white to-green-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-xl text-gray-600">
              Tanaman berkualitas dengan pelayanan terbaik
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="group text-center p-8 rounded-3xl bg-white hover:bg-gradient-to-br hover:from-green-50 hover:to-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg group-hover:shadow-green-300 transition-shadow duration-300">
                <Leaf className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tanaman Berkualitas</h3>
              <p className="text-gray-600 leading-relaxed">
                Semua tanaman dipilih dengan teliti untuk memastikan kualitas terbaik dan kesehatan optimal.
              </p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-white hover:bg-gradient-to-br hover:from-green-50 hover:to-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg group-hover:shadow-green-300 transition-shadow duration-300">
                <Sun className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Panduan Perawatan</h3>
              <p className="text-gray-600 leading-relaxed">
                Kami menyediakan panduan lengkap cara merawat setiap tanaman agar tumbuh subur.
              </p>
            </div>
            
            <div className="group text-center p-8 rounded-3xl bg-white hover:bg-gradient-to-br hover:from-green-50 hover:to-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg group-hover:shadow-green-300 transition-shadow duration-300">
                <Droplets className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Stok Terjaga</h3>
              <p className="text-gray-600 leading-relaxed">
                Koleksi tanaman kami selalu fresh dan stok terjaga sepanjang tahun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plants Section */}
      <section className="py-24 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Tanaman Pilihan
            </h2>
            <p className="text-xl text-gray-600">
              Koleksi favorit pelanggan kami
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredPlants.map((plant) => (
              <Link key={plant.id} to={`/product/${plant.id}`}>
                <Card className="group h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-white overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={plant.image} 
                      alt={plant.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-green-600 transition-colors duration-300">{plant.name}</CardTitle>
                    <CardDescription className="line-clamp-2">{plant.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-green-600">
                      Rp {plant.price.toLocaleString('id-ID')}
                    </span>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white rounded-full px-6">
                      Detail
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/catalog">
              <Button size="lg" className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-lg px-10 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                Lihat Semua Produk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-green-600 via-green-700 to-green-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Mempercantik Ruangan Anda?
          </h2>
          <p className="text-xl text-green-50 mb-10 leading-relaxed">
            Jelajahi koleksi lengkap tanaman kami dan temukan yang sempurna untuk rumah Anda.
          </p>
          <Link to="/catalog">
            <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 text-lg px-12 py-7 rounded-full shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-105">
              Mulai Berbelanja
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
