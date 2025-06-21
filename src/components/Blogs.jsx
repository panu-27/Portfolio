'use client';
import { useState, useEffect } from 'react';

const blogs = [
    {
        title: "Top 5 Free React Native Ui Component Libraries in 2025",
        description: "Five awesome, free React Native component libraries that will boost your productivity and make your ...",
    },
    {
        title: "How to Add Custom Fonts in React Native with Tailwind CSS",
        description: "Custom fonts in React Native can elevate your app's design and user experience. In this blog post, w...",
    },
    {
        title: "Top 5 Note-Taking Platforms for Productivity and Creativity",
        description: "Note-Taking Platforms for Productivity and Creativity...",
    },
    {
        title: "Mastering Redux Toolkit",
        description: "Redux Toolkit simplifies state management in React apps. This guide covers essential concepts...",
    },
    {
        title: "Understanding Next.js App Router vs Page Router",
        description: "Detailed comparison between App Router and Page Router in Next.js and their best use cases...",
    },
    {
        title: "GraphQL vs REST: Choosing the Right API for Your Project",
        description: "A comprehensive look at GraphQL and REST architectures, helping you decide which is best for your application.",
    },
    {
        title: "Demystifying React Hooks: A Deep Dive",
        description: "Explore the power of React Hooks with practical examples and best practices for building robust components.",
    },
];

const Blogs = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [translateX, setTranslateX] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [itemsPerPage, setitemsPerPage] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) { // Mobile breakpoint
                setitemsPerPage(1);
            } else {
                setitemsPerPage(3); // Tablet/Desktop and larger
            }
            setCurrentIndex(0); // Reset currentIndex when itemsPerPage changes
        };

        handleResize(); // Set initial itemsPerPage on mount
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        setIsTransitioning(true);
        let newTranslateX;
        if (itemsPerPage === 1) { // Use '===' for comparison
            newTranslateX = -currentIndex * (80); // Assuming 80% width per item + gap
        } else {
            newTranslateX = -currentIndex * (100 / 3); // Each item takes 1/3rd of the container width
        }
        setTranslateX(newTranslateX);

        const timer = setTimeout(() => {
            setIsTransitioning(false);
        }, 500); // Duration of the transition

        return () => clearTimeout(timer);
    }, [currentIndex, itemsPerPage]); // Corrected dependency array

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    const handleNext = () => {
        // blogs.length - itemsPerPage because we display 'itemsPerPage' items at a time
        if (currentIndex < blogs.length - itemsPerPage) {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    return (
        <div className="w-full mt-16">
            <div className='flex justify-between items-center mb-2'>
                <h2 className="text-2xl font-semibold mb-6 text-blogs-heading">Favourite Blogs</h2>
                <div className='p-2 flex gap-2 justify-center items-end'>
                    <button
                        onClick={handlePrev}
                        className={`
                            bg-blog-button-bg text-blog-button-text p-2 h-9 flex items-center justify-center w-9 rounded-md
                            border-[0.5px] border-blog-button-border shadow-md
                            hover:bg-blog-button-hover-bg transition-colors duration-300
                            ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80'}
                        `}
                        disabled={currentIndex === 0}
                    >
                        {'<'}
                    </button>
                    <button
                        onClick={handleNext}
                        className={`
                            bg-blog-button-bg text-blog-button-text p-2 h-9 flex items-center justify-center w-9 rounded-md
                            border-[0.5px] border-blog-button-border shadow-md
                            hover:bg-blog-button-hover-bg transition-colors duration-300
                            ${currentIndex >= blogs.length - itemsPerPage ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80'}
                        `}
                        disabled={currentIndex >= blogs.length - itemsPerPage} // Corrected condition
                    >
                        {'>'}
                    </button>
                </div>
            </div>

            <div className="w-full flex justify-center items-center overflow-hidden relative">
                <div
                    className={`flex transition-transform duration-500 ease-in-out w-full`}
                    style={{ transform: `translateX(${translateX}%)` }}
                >
                    {blogs.map((blog, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[80%] sm:w-1/3 px-3 box-border cursor-pointer"
                        >
                            <div
                                className="
                                    bg-blog-card-bg rounded-xl p-3 shadow-md
                                    hover:scale-[1.02] transition-transform duration-300 ease-in-out h-full
                                "
                            >
                                <h3 className="font-semibold text-lg mb-2 leading-tight h-20 line-clamp-3 text-blog-card-heading">
                                    {blog.title}
                                </h3>
                                <hr className="border-blog-hr-border my-2 opacity-50 transition-colors duration-300" />
                                <p className="text-blog-description-text text-sm line-clamp-3 h-24">
                                    {blog.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blogs;   