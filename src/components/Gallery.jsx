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
        { id: 'int-1', type: 'video', src: '/internship/rive.mp4', title: 'Rive Interactive Animation', size: 'large' },
        { id: 'int-2', type: 'video', src: '/internship/lottie_letter.mp4', title: 'Lottie Physics Animation', size: 'normal' },
        { id: 'int-3', type: 'image', src: '/internship/figma_screen1.png', title: 'Figma UI Prototype', size: 'normal' },
        { id: 'int-5', type: 'video', src: '/internship/old_robot.mp4', title: '3D Robot Concept', size: 'large' },

        // All Found Art Works
        { id: 'art-1', type: 'image', src: '/art-works/1762245290353.jpg', title: 'Artwork 1', size: 'normal' },
        { id: 'art-2', type: 'image', src: '/art-works/IMG-20250806-WA0015.jpg', title: 'Artwork 2', size: 'normal' },
        { id: 'art-3', type: 'image', src: '/art-works/IMG_20251109_141308.jpg', title: 'Artwork 3', size: 'normal' },
        { id: 'art-4', type: 'image', src: '/art-works/IMG_20251109_185754.jpg', title: 'Artwork 4', size: 'normal' },
        { id: 'art-9', type: 'image', src: '/art-works/Picsart_25-11-09_19-24-24-596.jpg', title: 'Artwork 9', size: 'normal' },
        { id: 'art-10', type: 'image', src: '/art-works/Picsart_25-11-09_19-25-41-059.jpg', title: 'Artwork 10', size: 'normal' },
        { id: 'art-11', type: 'image', src: '/art-works/Picsart_25-11-09_19-34-28-039.jpg', title: 'Artwork 11', size: 'normal' },
        { id: 'art-12', type: 'image', src: '/art-works/Picsart_25-11-09_19-42-22-185.jpg', title: 'Artwork 12', size: 'normal' },
        { id: 'art-13', type: 'image', src: '/art-works/Picsart_25-11-09_19-44-52-646.jpg', title: 'Artwork 13', size: 'normal' },
        { id: 'art-14', type: 'image', src: '/art-works/Picsart_25-11-09_19-45-32-778.jpg', title: 'Artwork 14', size: 'normal' },
        { id: 'art-15', type: 'image', src: '/art-works/Picsart_25-11-09_19-46-54-539.jpg', title: 'Artwork 15', size: 'normal' },
        { id: 'art-16', type: 'image', src: '/art-works/cff3f27b-cc46-47de-8424-9529c84292df.png', title: 'Featured Illustration', size: 'large' },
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
