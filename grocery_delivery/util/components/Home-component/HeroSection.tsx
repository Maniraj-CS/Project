"use client"
import { Leaf, ShoppingBasket, Smartphone, Truck } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import Image from 'next/image'


const HeroSection = () => {

	const slides = [
		{
			id: 1,
			icone: <Leaf className='w-20 h-20 sm:w-28 sm:h-28 text-green-400 drop-shadow-lg'></Leaf>,
			title: "Fresh Organic Groceries",
			subtitle: "Farm-fresh fruits, vegetables, and daily essentials delivered to you",
			btnText: "Shop Now",
			bg: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
		},
		{
			id: 2,
			icone: <Truck className='w-20 h-20 sm:w-28 sm:h-28 text-yellow-400 drop-shadow-lg'></Truck>,
			title: "Fast and Reliable Delivery",
			subtitle: "We ensure your groceries reach your dropstep in on time.",
			btnText: "Order Now",
			bg: "https://images.unsplash.com/photo-1666611036750-713c1ddb4ace?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
		},
		{
			id: 3,
			icone: <Smartphone className='w-20 h-20 sm:w-28 sm:h-28 text-blue-400 drop-shadow-lg'></Smartphone>,
			title: "Stop Anytime , Anywhere",
			subtitle: "Easy and seamless online grocery shopping experience",
			btnText: "Got Started",
			bg: "https://images.unsplash.com/photo-1688964420317-0c48f1d3781d?q=80&w=1885&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
		}
	]

	const [currentSlide, setCurrentSlide] = useState(0)

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentSlide(prev => (prev + 1) % slides.length)
		}, 5000)

		return () => clearInterval(timer)
	}, [])

	return (
		<div
			className='relative w-[90%] mx-auto mt-32 h-[80vh] rounded-3xl overflow-hidden shadow-2xl'
		>

			<AnimatePresence mode='wait'>
				<motion.div
					key={currentSlide}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5 }}
					exit={{ opacity: 0 }}
					className='absolute inset-0'
				>
					<Image alt='slide' src={slides[currentSlide]?.bg}
						fill
						priority
						className='object-cover'
					></Image>
					<div className='absolute inset-0 bg-black/50 backdrop-blur-[1px]' />
				</motion.div>
			</AnimatePresence>

			<div
				className='absolute inset-0 flex items-center jsutify-center text-center text-white px-6'
			>

				<motion.div
					initial={{ y: 30, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.5 }}
					className='flex flex-col items-center justify-center gap-6 max-w-3xl'
				>

					<div className='bg-white/10 backdrop-blur-md p-6 rounded-full shadow-lg'>
						{slides[currentSlide].icone}
					</div>
					<h1 className='text-3xl sm:text-5xl md:text-6xl font-extrabold
									tracking-tight drop-shadow-lg'>{slides[currentSlide].title}</h1>
					<p className='text-lg sm:text-xl text-gray-200 max-w-2xl'>
						{slides[currentSlide].subtitle}</p>
					<motion.button
						whileHover={{ scale: 1.09 }}
						whileTap={{ scale: 0.96 }}
						transition={{ duration: 0.2 }}
						className='mt-4 bg-white text-green-700 hover:bg-green-100 px-8 py-3 rounded-full
										font-semibold shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer'
					>
						<ShoppingBasket className='w-5 h-5'></ShoppingBasket>
						{slides[currentSlide].btnText}
					</motion.button>

				</motion.div>

			</div>

			<div className='absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3'>
				{slides.map((_, index) => {
					return (
						<button
							key={index}
							className={` w-3 h-3 rounded-full transition-all ${index == currentSlide ? "bg-white w-6" : "bg-white/50"
								}`}>

						</button>
					)
				})}
			</div>
		</div>
	)
}

export default HeroSection
