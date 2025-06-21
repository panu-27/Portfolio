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
    // State to manage the actual translation for animation
    const [translateX, setTranslateX] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);


    useEffect(() => {
        // When currentIndex changes, start the transition
        // We calculate the target translateX based on the index.
        // Assuming each card is 1/3rd of the width plus gap, roughly
        // If your grid truly takes care of layout, we just need to shift the *container*
        // by the width of one card + its share of the gap.
        // This is the trickiest part to get right without explicit widths.

        // For a grid-based carousel where items remain in the grid,
        // we'll simulate the slide by making the items appear/disappear.
        // A true slide on a grid is complex.

        // Let's reconsider the animation. The original approach had a grid
        // displaying 3 items and then shifting the entire grid.
        // The issue was React re-rendering.
        // To keep the grid, we need to animate the content *within* the grid,
        // which means the items themselves, or a wrapper around the *displayed* items.

        // Reverting to a more standard carousel approach for smooth animation,
        // which might slightly affect how Tailwind renders the 'gap',
        // but preserves the overall layout.

        // If you absolutely need the grid system to handle gaps,
        // then a smooth slide with `transform: translateX` is best done
        // by ensuring all items are in a flex row and then translating that row.
        // Your original code with `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3`
        // applies a grid *to the parent*, not making the items flex.

        // To keep the `grid` and its `gap`, the easiest way to solve the
        // animation problem is to leverage CSS keyframes or
        // a more robust animation library.

        // Let's re-implement the previous solution but with a clearer focus
        // on preserving the visual output, including the `gap-6`.
        // The `flex` approach with calculated `w-1/3` and `px-3` was the closest.
        // The `px-3` was to simulate half of a gap on each side of the card, effectively `gap-6`.

        // If your original intention was that only 3 blogs are rendered at any time,
        // and they 'snap' into place, then the `transition-transform` on the
        // `grid` element was meant to provide a fade-like or quick-snap animation.
        // But `translate-x-[100%]` means it shifts off screen and then the new one appears.

        // The bug in your original transition was that React would unmount the entire
        // grid div and remount a new one when `currentIndex` changed.
        // This means the CSS transition never had a chance to play out because
        // the element it was supposed to animate *on* was removed from the DOM.

        // To fix this while keeping your CSS and just improving the animation:
        // We need a wrapper around the `blogs.slice` that maintains its identity
        // for the transition, but the items inside change.
        // This is typically handled by having all items present and translating the container.

        // Let's try this: keep the `flex` approach, but adjust widths
        // to better mimic your `grid` appearance and `gap`.

        setIsTransitioning(true);
        // This ensures the transition class is applied
        const newTranslateX = -currentIndex * (100 / 3); // Each item takes 1/3rd of the container width
        setTranslateX(newTranslateX);

        // After the transition, if you need to reset anything, you can use a timeout
        // For simple transform, it's not strictly necessary to reset.
        const timer = setTimeout(() => {
            setIsTransitioning(false);
        }, 500); // Duration of the transition

        return () => clearTimeout(timer);

    }, [currentIndex]);


    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    const handleNext = () => {
        // blogs.length - 3 because we display 3 items at a time
        if (currentIndex < blogs.length - 3) {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    return (
        <div className="w-full mt-16">
            <div className='flex justify-between items-center mb-2'>
                <h2 className="text-2xl font-semibold mb-6">Favourite Blogs</h2>
                <div className='p-2 flex gap-2 justify-center items-end'>
                    <button
                        onClick={handlePrev}
                        className="bg-[#1a1a1a] text-white p-2 h-9 flex items-center justify-center w-9 rounded-md border-[0.5px] border-white shadow-md hover:bg-gray-800 opacity-50"
                        disabled={currentIndex === 0}
                    >
                        {'<'}
                    </button>
                    <button
                        onClick={handleNext}
                        className="bg-[#1a1a1a] text-white p-2 h-9 flex items-center justify-center w-9 rounded-md border-[0.5px] border-white shadow-md hover:bg-gray-800 opacity-50"
                        disabled={currentIndex >= blogs.length - 3}
                    >
                        {'>'}
                    </button>
                </div>
            </div>

            <div className="w-full flex justify-center items-center overflow-hidden relative">
                {/* This wrapper div is the one that will slide */}
                <div
                    className={`flex transition-transform duration-500 ease-in-out w-full`}
                    style={{ transform: `translateX(${translateX}%)` }}
                >
                    {blogs.map((blog, index) => (
                        <div
                            key={index}
                            // These widths and padding simulate your original grid-cols-3 with gap-6
                            // w-[calc(33.333%-16px)] for 3 items and gap-6 (16px total gap per item)
                            // Or, simpler with flex basis for equal distribution and margin for gap:
                            className="flex-shrink-0 w-1/3 px-3 box-border" // px-3 for half of gap-6 on each side (total 6px or 0.75rem each side for a 1.5rem gap)
                                                                            // This effectively creates 12px (3*4) padding on each side.
                                                                            // You had `gap-6` in the grid. 6 units is 1.5rem or 24px.
                                                                            // So, to simulate a 24px gap with `px`, you'd need `px-3` (12px) on each side
                                                                            // of the card for a total of 24px between cards.
                        >
                            <div
                                className="bg-[#1E1E21] rounded-xl p-3 shadow-md hover:scale-[1.02] transition-transform duration-300 ease-in-out h-full"
                            >
                                <h3 className="font-semibold text-lg mb-2 leading-tight h-20 line-clamp-3">
                                    {blog.title}
                                </h3>
                                <hr className="border-gray-700 my-2 opacity-50" />
                                <p className="text-gray-400 text-sm line-clamp-3 h-24">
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