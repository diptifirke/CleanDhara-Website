"use client"

import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import {useEffect, useState} from "react";
import {Button} from "@/components/ui/button";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
    const [currentSlide, setCurrentSlide] = useState(0)

    const images = [
        "/flash/flash-1.jpg",
        "/flash/flash-2.jpg",
        "/flash/flash-3.jpg",
        "/flash/flash-4.jpg",
        "/flash/flash-5.jpg",
    ]

    useEffect(() => {
        const backgroundTimer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % images.length)
        }, 4000) // Different timing for background

        return () => clearInterval(backgroundTimer)
    }, [images.length])
  return (
    <html lang="en">
    <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
    <div className="wrap bg-white">
        {/* Header Section */}
        <header className="w-full px-6 py-6 bg-white border-b border-gray-200">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                {/* Logo - Left Side */}
                <div className="flex-shrink-0">
                    <div className="text-center">
                        <img src="/logo.jpg" alt="Clean Dhara Logo" className="h-40"/>
                    </div>
                </div>

                <div className="flex-1 text-center px-8">
                    <h1 className="text-4xl font-bold text-blue-700 mb-2 text-balance">CleanDhara</h1>
                    <p className="mb-3 font-bold">
                        "स्वच्छ रामकुंड, सुंदर नाशिक"
                    </p>
                    <p className="mb-3 font-bold">
                        "Clean Ghat, Clean City"
                    </p>
                    <p className="mb-3 font-bold">
                        "Don't Be Mean, Keep the Surroundings Clean"
                    </p>
                </div>
            </div>
        </header>

        <nav className="w-full bg-slate-700">
            <div className="max-w-7xl mx-auto">
                <div className="flex">
                    <Button
                        variant="ghost"
                        className="text-white hover:bg-slate-600 px-6 py-4 rounded-none border-r border-slate-600"
                        onClick={() => window.location.href = '/'}
                    >
                        Home
                    </Button>
                    <Button
                        variant="ghost"
                        className="text-white hover:bg-slate-600 px-6 py-4 rounded-none border-r border-slate-600"
                        onClick={() => window.location.href = '/mission-vision'}
                    >
                        Mission & Vision
                    </Button>
                    <Button
                        variant="ghost"
                        className="text-white hover:bg-slate-600 px-6 py-4 rounded-none border-r border-slate-600"
                        onClick={() => window.location.href = '/activities'}
                    >
                        Activities
                    </Button>
                    <Button
                        variant="ghost"
                        className="text-white hover:bg-slate-600 px-6 py-4 rounded-none border-r border-slate-600"
                        onClick={() => window.open('https://diptifirke03.github.io/CleanDhara/', '_blank')}
                    >
                        Quiz
                    </Button>
                    <Button
                        variant="ghost"
                        className="text-white hover:bg-slate-600 px-6 py-4 rounded-none border-r border-slate-600"
                        onClick={() => window.location.href = '/qr'}
                    >
                        QR
                    </Button>
                </div>
            </div>
        </nav>

        <div className="relative w-full h-96 bg-gradient-to-r from-red-400 to-pink-400 overflow-hidden">
            <img
                src={images[currentSlide] || "/placeholder.svg"}
                alt="CleanDhara Environmental Initiative"
                className="w-full h-full object-cover transition-opacity duration-500"
            />
            {/*<div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">*/}
            {/*    <div className="bg-black bg-opacity-70 text-white px-6 py-2 rounded">*/}
            {/*        <h3 className="text-lg font-semibold">Environmental Excellence 2024-25</h3>*/}
            {/*    </div>*/}
            {/*</div>*/}

            {/* Navigation arrows */}
            <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70"
            >
                ‹
            </button>
            <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % images.length)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center text-white hover:bg-opacity-70"
            >
                ›
            </button>
        </div>
    </div>
    {children}
    </body>
    </html>
  )
}
