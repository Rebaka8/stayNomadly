import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
    images: string[];
    location: string;
    distance: string;
    dates: string;
    price: string;
    rating: number;
    isGuestFavorite?: boolean;
}

export default function PropertyCard({
    images,
    location,
    distance,
    dates,
    price,
    rating,
    isGuestFavorite
}: PropertyCardProps) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIdx((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group flex flex-col gap-3 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Carousel Container */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden group-hover:shadow-md transition-shadow duration-300">

                {/* Heart Icon */}
                <button
                    onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
                    className="absolute top-3 right-3 z-20 p-2 rounded-full hover:scale-110 active:scale-95 transition-transform"
                >
                    <Heart className={cn(
                        "w-6 h-6 drop-shadow-md transition-colors",
                        isLiked ? "fill-sunset text-sunset" : "fill-black/30 text-white"
                    )} />
                </button>

                {/* Guest Favorite Badge */}
                {isGuestFavorite && (
                    <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm flex items-center gap-1 border border-black/5">
                        Guest favorite
                    </div>
                )}

                {/* Image Slider */}
                <AnimatePresence initial={false}>
                    <motion.img
                        key={currentIdx}
                        src={images[currentIdx]}
                        alt={location}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>

                {/* Navigation Chevrons */}
                <AnimatePresence>
                    {isHovered && images.length > 1 && (
                        <>
                            {currentIdx > 0 && (
                                <motion.button
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    onClick={prevImage}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white backdrop-blur-sm p-1.5 rounded-full shadow-md text-slate-800"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </motion.button>
                            )}
                            {currentIdx < images.length - 1 && (
                                <motion.button
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    onClick={nextImage}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white backdrop-blur-sm p-1.5 rounded-full shadow-md text-slate-800"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </motion.button>
                            )}
                        </>
                    )}
                </AnimatePresence>

                {/* Dot Indicators */}
                {images.length > 1 && (
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                        {images.map((_, idx) => (
                            <div
                                key={idx}
                                className={cn(
                                    "rounded-full transition-all duration-300",
                                    idx === currentIdx ? "w-2.5 h-2.5 bg-white scale-100 opacity-100" : "w-1.5 h-1.5 bg-white/60 scale-90 opacity-70"
                                )}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Property Details */}
            <div className="flex justify-between items-start mt-1">
                <div className="flex flex-col">
                    <h3 className="font-semibold text-slate-900 group-hover:text-ocean transition-colors">{location}</h3>
                    <p className="text-slate-500 text-[15px]">{distance}</p>
                    <p className="text-slate-500 text-[15px]">{dates}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <span className="font-bold text-slate-900">{price}</span>
                        <span className="text-slate-900">night</span>
                    </div>
                </div>
                <div className="flex items-center gap-1 text-[15px] pt-0.5">
                    <Star className="w-4 h-4 fill-slate-900 text-slate-900" />
                    <span className="text-slate-900 font-light tracking-tight">{rating.toFixed(2)}</span>
                </div>
            </div>
        </motion.div>
    );
}
