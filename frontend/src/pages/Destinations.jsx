import React, { useState, useMemo } from 'react';
import { MapPin, Star, Heart, Clock, Users, TrendingUp } from 'lucide-react';
import Footer from '../components/layout/Footer';

export default function Destinations() {
    const [favorites, setFavorites] = useState(new Set());
    const [filter, setFilter] = useState('All Destinations');

    const toggleFavorite = (id) => {
        const newFavorites = new Set(favorites);
        if (newFavorites.has(id)) {
            newFavorites.delete(id);
        } else {
            newFavorites.add(id);
        }
        setFavorites(newFavorites);
    };

    const destinations = useMemo(() => [
        {
            id: 1,
            name: 'Paris, France',
            image: '/assets/destinations/paris,france.png',
            rating: 4.9,
            reviews: 2450,
            bestFor: 'Romance, Culture',
            season: 'Spring & Fall',
            cost: '$$$'
        },
        {
            id: 2,
            name: 'Tokyo, Japan',
            image: '/assets/destinations/tokyo.png',
            rating: 4.8,
            reviews: 1890,
            bestFor: 'Tech, Culture, Food',
            season: 'Spring & Autumn',
            cost: '$$$'
        },
        {
            id: 3,
            name: 'Barcelona, Spain',
            image: '/assets/destinations/barcelona.png',
            rating: 4.7,
            reviews: 2100,
            bestFor: 'Art, Beach, Architecture',
            season: 'May-October',
            cost: '$$'
        },
        {
            id: 4,
            name: 'Bali, Indonesia',
            image: '/assets/destinations/bali.png',
            rating: 4.8,
            reviews: 3200,
            bestFor: 'Beach, Spirituality, Budget',
            season: 'April-October',
            cost: '$'
        },
        {
            id: 5,
            name: 'New York, USA',
            image: '/assets/destinations/new york.png',
            rating: 4.6,
            reviews: 3890,
            bestFor: 'City Life, Broadway, Food',
            season: 'Spring & Fall',
            cost: '$$$'
        },
        {
            id: 6,
            name: 'Dubai, UAE',
            image: '/assets/destinations/dubai.png',
            rating: 4.7,
            reviews: 2670,
            bestFor: 'Luxury, Desert, Shopping',
            season: 'October-April',
            cost: '$$$'
        },
        {
            id: 7,
            name: 'Amsterdam, Netherlands',
            image: '/assets/destinations/amsterdam.png',
            rating: 4.8,
            reviews: 2340,
            bestFor: 'Cycling, Canals, Art',
            season: 'May-September',
            cost: '$$'
        },
        {
            id: 8,
            name: 'London, UK',
            image: '/assets/destinations/london.png',
            rating: 4.7,
            reviews: 3100,
            bestFor: 'History, Museums, Food',
            season: 'Summer',
            cost: '$$$'
        }
    ], []);

    const filtered = useMemo(() => {
        if (!filter || filter === 'All Destinations') return destinations;

        return destinations.filter((d) => {
            const best = d.bestFor.toLowerCase();
            const cost = d.cost || '';
            const f = filter.toLowerCase();

            if (f.includes('budget')) {
                return cost.includes('$') && !cost.includes('$$$') || best.includes('budget');
            }
            if (f.includes('luxury')) {
                return cost.includes('$$$') || best.includes('luxury');
            }
            if (f.includes('beach')) return best.includes('beach');
            if (f.includes('mountain')) return best.includes('mountain');
            if (f.includes('cultur') || f.includes('culture')) return best.includes('culture') || best.includes('art');

            return true;
        });
    }, [filter, destinations]);

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-teal-400 via-teal-500 to-cyan-600 text-white py-20 group">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 transform transition-transform duration-500 hover:scale-105 hover:tracking-wide">
                        Explore Destinations
                    </h1>
                    <div className="w-28 h-1 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 mb-6 transition-all duration-700 group-hover:scale-105" />
                    <p className="text-xl md:text-2xl opacity-90 max-w-3xl">
                        Discover amazing places around the world, carefully curated for every type of traveler.
                    </p>
                </div>
            </div>

            {/* Filter Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex flex-wrap gap-4 mb-12">
                        {['All Destinations', 'Budget Friendly', 'Luxury', 'Beach', 'Mountains', 'Cultural'].map((label) => (
                            <FilterButton
                                key={label}
                                label={label}
                                active={filter === label}
                                onClick={() => setFilter(label)}
                            />
                        ))}
                    </div>
            </div>

            {/* Destinations Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filtered.map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                            isFavorite={favorites.has(destination.id)}
                            onToggleFavorite={() => toggleFavorite(destination.id)}
                        />
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-br from-teal-400 via-teal-500 to-cyan-600 text-white py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Explore?
                    </h2>
                    <p className="text-xl mb-10 opacity-90">
                        Start planning your next adventure with TourEase
                    </p>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-semibold transition text-lg">
                        Plan Your Trip
                    </button>
                </div>
            </div>
            <Footer />
        </div>
    );
}

function FilterButton({ label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`px-6 py-2 rounded-full font-semibold transition transform ${active
                ? 'bg-teal-500 text-white shadow-lg scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'
                } focus:outline-none focus:ring-2 focus:ring-teal-300`}
        >
            {label}
        </button>
    );
}

function DestinationCard({ destination, isFavorite, onToggleFavorite }) {
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all overflow-hidden group cursor-pointer transform hover:-translate-y-1">
            <div className="h-48 relative overflow-hidden">
                <img
                    src={encodeURI(destination.image)}
                    alt={destination.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition" />
                <button
                    onClick={onToggleFavorite}
                    className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition z-10"
                >
                    <Heart
                        className={`w-6 h-6 transition ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                            }`}
                    />
                </button>
                <div className="absolute left-4 bottom-4 bg-white bg-opacity-90 text-sm text-gray-700 px-3 py-1 rounded-full font-semibold">
                    {destination.cost}
                </div>
            </div>

            <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{destination.name}</h3>

                <div className="flex items-center mb-3">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="ml-2 font-semibold">{destination.rating}</span>
                    <span className="text-gray-500 text-sm ml-2">({destination.reviews})</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {destination.bestFor.split(',').slice(0, 4).map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                            {tag.trim()}
                        </span>
                    ))}
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-teal-600" />
                        Best season: {destination.season}
                    </div>
                </div>

                <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 rounded-lg font-semibold transition">
                    Explore
                </button>
            </div>
        </div>
    );
}
