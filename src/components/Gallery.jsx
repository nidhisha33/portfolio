import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import '../Gallery.css';

const GalleryItem = ({ src, type, title, size = "normal", onClick }) => {
    const [isHovered, setIsHovered] = useState(false);

    const sliceVariants = {
        hidden: { clipPath: 'inset(0% 0% 0% 0%)' },
        hover: {
            clipPath: [
                'inset(0% 0% 0% 0%)',
                'inset(10% 0% 10% 0%)',
                'inset(0% 0% 0% 0%)'
            ],
            transition: { duration: 0.4, ease: "easeInOut" }
        }
    };

    return (
        <motion.div
            className={`gallery-item ${size === 'large' ? 'large' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.02 }}
            onClick={onClick}
        >
            {type === 'video' ? (
                <motion.video
                    src={src}
                    autoPlay
                    loop
                    muted
                    className="gallery-media"
                    variants={sliceVariants}
                    animate={isHovered ? "hover" : "hidden"}
                />
            ) : (
                <motion.img
                    src={src}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="gallery-media"
                    variants={sliceVariants}
                    animate={isHovered ? "hover" : "hidden"}
                />
            )}

            <div className="gallery-overlay">
                <h3 className="gallery-title font-display">{title}</h3>
            </div>
        </motion.div>
    );
};

const Gallery = () => {
    const [selectedItem, setSelectedItem] = useState(null);

    const works = [
        // Internship Section
        { id: 'int-1', type: 'video', src: '/internship/1.mp4', title: 'Internship Video 1', size: 'large' },
        { id: 'int-2', type: 'video', src: '/internship/2.mp4', title: 'Internship Video 2', size: 'normal' },
        { id: 'int-3', type: 'video', src: '/internship/3.mp4', title: 'Internship Video 3', size: 'large' },
        { id: 'int-4', type: 'video', src: '/internship/4.mp4', title: 'Internship Video 4', size: 'normal' },
        { id: 'int-img-3', type: 'image', src: '/internship/3.webp', title: 'Internship Image 3', size: 'normal' },
        { id: 'int-img-4', type: 'image', src: '/internship/4.webp', title: 'Internship Image 4', size: 'normal' },
        { id: 'int-img-5', type: 'image', src: '/internship/5.webp', title: 'Internship Image 5', size: 'normal' },
        { id: 'int-img-6', type: 'image', src: '/internship/6.webp', title: 'Internship Image 6', size: 'normal' },

        // Art Works - Verified existing files only
        { id: 'art-1', type: 'image', src: '/art-works/1.webp', title: 'Artwork 1', size: 'normal' },
        { id: 'art-2', type: 'image', src: '/art-works/2.webp', title: 'Artwork 2', size: 'normal' },
        { id: 'art-9', type: 'image', src: '/art-works/9.webp', title: 'Artwork 9', size: 'normal' },
        { id: 'art-10', type: 'image', src: '/art-works/10.webp', title: 'Artwork 10', size: 'normal' },
        { id: 'art-11', type: 'image', src: '/art-works/11.webp', title: 'Artwork 11', size: 'normal' },
        // { id: 'art-12', type: 'image', src: '/art-works/12.webp', title: 'Artwork 12', size: 'normal' },
        // { id: 'art-13', type: 'image', src: '/art-works/13.webp', title: 'Artwork 13', size: 'normal' },
        { id: 'art-14', type: 'image', src: '/art-works/14.webp', title: 'Artwork 14', size: 'normal' },
        { id: 'art-15', type: 'image', src: '/art-works/15.webp', title: 'Artwork 15', size: 'normal' },
        { id: 'art-16', type: 'image', src: '/art-works/16.webp', title: 'Artwork 16', size: 'large' },
        { id: 'art-17', type: 'image', src: '/art-works/17.webp', title: 'Artwork 17', size: 'normal' },
        { id: 'art-18', type: 'image', src: '/art-works/18.webp', title: 'Artwork 18', size: 'normal' },
        { id: 'art-19', type: 'image', src: '/art-works/19.webp', title: 'Artwork 19', size: 'normal' },
        { id: 'art-20', type: 'image', src: '/art-works/20.webp', title: 'Artwork 20', size: 'normal' },
        { id: 'art-21', type: 'image', src: '/art-works/21.webp', title: 'Artwork 21', size: 'normal' },
        { id: 'art-22', type: 'image', src: '/art-works/22.webp', title: 'Artwork 22', size: 'normal' },
        { id: 'art-23', type: 'image', src: '/art-works/23.webp', title: 'Artwork 23', size: 'normal' },
        { id: 'art-24', type: 'image', src: '/art-works/24.webp', title: 'Artwork 24', size: 'normal' },
        { id: 'art-25', type: 'image', src: '/art-works/25.webp', title: 'Artwork 25', size: 'normal' },
        { id: 'art-26', type: 'image', src: '/art-works/26.webp', title: 'Artwork 26', size: 'normal' },
        { id: 'art-27', type: 'image', src: '/art-works/27.webp', title: 'Artwork 27', size: 'normal' },
        { id: 'art-28', type: 'image', src: '/art-works/28.webp', title: 'Artwork 28', size: 'normal' },
        { id: 'art-29', type: 'image', src: '/art-works/29.webp', title: 'Artwork 29', size: 'normal' },
        { id: 'art-30', type: 'image', src: '/art-works/30.webp', title: 'Artwork 30', size: 'normal' },
        { id: 'art-31', type: 'image', src: '/art-works/31.webp', title: 'Artwork 31', size: 'normal' },
        { id: 'art-32', type: 'image', src: '/art-works/32.webp', title: 'Artwork 32', size: 'normal' },
        { id: 'art-33', type: 'image', src: '/art-works/33.webp', title: 'Artwork 33', size: 'normal' },
        { id: 'art-34', type: 'image', src: '/art-works/34.webp', title: 'Artwork 34', size: 'normal' },
        { id: 'art-35', type: 'image', src: '/art-works/35.webp', title: 'Artwork 35', size: 'normal' },
        { id: 'art-36', type: 'image', src: '/art-works/36.webp', title: 'Artwork 36', size: 'normal' },
        { id: 'art-37', type: 'image', src: '/art-works/37.webp', title: 'Artwork 37', size: 'normal' },
        { id: 'art-38', type: 'image', src: '/art-works/38.webp', title: 'Artwork 38', size: 'normal' },
        { id: 'art-39', type: 'image', src: '/art-works/39.webp', title: 'Artwork 39', size: 'normal' },
        { id: 'art-40', type: 'image', src: '/art-works/40.webp', title: 'Artwork 40', size: 'normal' },
        { id: 'art-41', type: 'image', src: '/art-works/41.webp', title: 'Artwork 41', size: 'normal' },
        { id: 'art-42', type: 'image', src: '/art-works/42.webp', title: 'Artwork 42', size: 'normal' },
        { id: 'art-43', type: 'image', src: '/art-works/43.webp', title: 'Artwork 43', size: 'normal' },
        { id: 'art-44', type: 'image', src: '/art-works/44.webp', title: 'Artwork 44', size: 'normal' },
        { id: 'art-45', type: 'image', src: '/art-works/45.webp', title: 'Artwork 45', size: 'normal' },
    ];

    return (
        <>
            <section id="work" className="gallery-section">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="section-title font-display"
                >
                    SELECTED <span className="text-gradient">WORKS</span>
                </motion.h2>

                <div className="gallery-grid">
                    {works.map((work) => (
                        <GalleryItem
                            key={work.id}
                            {...work}
                            onClick={() => setSelectedItem(work)}
                        />
                    ))}
                </div>
            </section>

            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="modal-backdrop"
                        onClick={() => setSelectedItem(null)}
                    >
                        <button className="modal-close" onClick={() => setSelectedItem(null)}>
                            <X size={32} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {selectedItem.type === 'video' ? (
                                <video
                                    src={selectedItem.src}
                                    controls
                                    autoPlay
                                    className="modal-media"
                                />
                            ) : (
                                <img
                                    src={selectedItem.src}
                                    alt={selectedItem.title}
                                    className="modal-media"
                                />
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Gallery;
