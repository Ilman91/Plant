import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { plants, categories } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
      const matchesCategory = selectedCategory === 'all' || plant.category === selectedCategory;
      const matchesSearch = plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           plant.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50/20 to-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Katalog Tanaman
          </h1>
          <p className="text-xl text-green-50">
            Temukan tanaman sempurna untuk rumah dan taman Anda
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Cari tanaman..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg border-2 border-gray-200 focus:border-green-500 rounded-2xl"
                />
              </div>
            </div>
            
            {/* Category Filter */}
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="w-5 h-5 text-gray-600" />
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-6 h-14 transition-all duration-300 ${
                  selectedCategory === 'all' 
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg' 
                    : 'hover:bg-green-50 hover:border-green-300'
                }`}
              >
                Semua
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-6 h-14 transition-all duration-300 ${
                    selectedCategory === cat.id 
                      ? 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg' 
                      : 'hover:bg-green-50 hover:border-green-300'
                  }`}
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between">
            <p className="text-gray-600">
              Menampilkan <span className="font-semibold text-green-700">{filteredPlants.length}</span> produk
            </p>
            {searchQuery && (
              <Badge variant="secondary" className="text-sm px-4 py-2 bg-green-100 text-green-800">
                Pencarian: {searchQuery}
              </Badge>
            )}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        {filteredPlants.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
              <Search className="w-16 h-16 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Tidak ada produk ditemukan</h3>
            <p className="text-gray-600 mb-6">Coba ubah filter atau kata kunci pencarian Anda</p>
            <Button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="bg-green-600 hover:bg-green-700 text-white rounded-full px-8 py-6"
            >
              Reset Filter
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredPlants.map((plant) => (
              <Link key={plant.id} to={`/product/${plant.id}`}>
                <Card className="group h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-white overflow-hidden">
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={plant.image} 
                      alt={plant.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {plant.stock < 10 && (
                      <Badge className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1">
                        Stok Terbatas
                      </Badge>
                    )}
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl group-hover:text-green-600 transition-colors duration-300 flex-1">
                        {plant.name}
                      </CardTitle>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {categories.find(c => c.id === plant.category)?.name}
                      </Badge>
                    </div>
                    <CardDescription className="line-clamp-2 mt-2">
                      {plant.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardFooter className="flex flex-col gap-4">
                    <div className="flex justify-between items-center w-full">
                      <span className="text-2xl font-bold text-green-600">
                        Rp {plant.price.toLocaleString('id-ID')}
                      </span>
                      <span className="text-sm text-gray-500">
                        Stok: {plant.stock}
                      </span>
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white rounded-full py-6 group-hover:shadow-lg transition-all duration-300">
                      Lihat Detail
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Catalog;
