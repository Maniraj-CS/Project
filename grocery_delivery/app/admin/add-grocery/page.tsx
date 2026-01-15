"use client"
import axios from 'axios'
import { ArrowLeft, Loader, PlusCircle, Upload } from 'lucide-react'
import { animateMini } from 'motion'
import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ChangeEvent, FormEvent, useState } from 'react'

const Category = [
	"Fruit & Vegetables",
	"Dairy & Eggs",
	"Rice , Atta & Grains",
	"Snacks & Biscuits",
	"Spices & Masalas",
	"Beverages & Drinks",
	"Personal Care",
	"Household Essentials",
	"Instant & Packaged Food",
	"Baby & Pet Care"
]

const Units = ["kg", "g", "liter", "ml", "pice", "pack"]

const AddGrocery = () => {

	const [name, setName] = useState("")
	const [category, setCategory] = useState("")
	const [units, setUnits] = useState("")
	const [price, setPrice] = useState("")
	const [preview, setPreview] = useState<string | null>(null)
	const [image, setImage] = useState<File | null>(null)
	const [loading , setLoading] = useState(false)

	const handelImageChange = (e: ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files
		if (!files || files.length < 0) {
			return
		}

		const file = files[0]
		setImage(file)
		setPreview(URL.createObjectURL(file))
	}

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault()
		setLoading(true)
		try {

			const formData = new FormData()
			formData.append("name", name)
			formData.append("category", category)
			formData.append("unit", units)
			formData.append("price", price)
			if (image) {
				formData.append("image", image)
			}
			const result = await axios.post("/api/admin/add-grocery", formData)
			setLoading(false)
			console.log(result.data)

		} catch (error) {
			setLoading(false)
			console.log(error)
		}
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-linear-to-br
    from-green-50 to-white py-16 relative'>
			<Link href={"/"}
				className='absolute top-6 left-6 flex items-center gap-2 text-green-700
      font-semibold bg-white px-4 py-2 rounded-full shadow-md hover:bg-green-100
      hover:shadow-lg transition-all'
			>
				<ArrowLeft className='w-5 h-5'></ArrowLeft>
				<span className='hidden md:flex'>Back </span>
			</Link>

			<motion.div
				initial={{ y: 20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.4 }}
				className='bg-white w-full max-w-2xl shadow-2xl rounded-3xl border
    border-green-100 p-8'
			>

				<div className='flex flex-col items-center mb-8'>
					<div className='flex items-center gap-3'>
						<PlusCircle className='text-green-600 h-8 w-8'></PlusCircle>
						<h1>Add Your Groucery</h1>
					</div>

					<p className='text-gray-500 text-sm mt-2 text-center'>Fill out the details below
						to add a new grocery items.
					</p>
				</div>

				<form className='flex flex-col gap-6 w-full ' onSubmit={handleSubmit}>
					<label
						className='block text-gray-700 font-medium mb-1'
						htmlFor="groceryname"
					>Grocery Name <span className='text-red-500'>*</span></label>
					<input
						value={name}
						onChange={(e) => setName(e.target.value)}
						type="text"
						id="groceryname"
						className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2
					focus:ring-green-400 transition-all'
						placeholder='eg: sweets,Milk...' />

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4' >
						<div>
							<label
								className='block text-gray-700 font-medium mb-1'
							>Category <span className='text-red-500'>*</span>
							</label>
							<select name="category" className='w-full border-gray-300 rounded-xl
											px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 transition-all
											bg-white'
								value={category}
								onChange={(e) => setCategory(e.target.value)}
							>
								<option >Select Category</option>
								{
									Category.map((cat, id) => (
										<option key={id} value={cat}>{cat}</option>
									))
								}
							</select>
						</div>
						<div>
							<label
								className='block text-gray-700 font-medium mb-1'
							>Units <span className='text-red-500'>*</span>
							</label>
							<select name="units" className='w-full border-gray-300 rounded-xl
											px-4 py-3 outline-none focus:ring-2 focus:ring-green-400 transition-all
											bg-white'
								value={units}
								onChange={(e) => setUnits(e.target.value)}
							>
								<option >Select Units</option>
								{
									Units.map((unit, id) => (
										<option key={id} value={unit}>{unit}</option>
									))
								}
							</select>
						</div>
					</div>
					<div>
						<label
							className='block text-gray-700 font-medium mb-1'
							htmlFor="price"
						>Price <span className='text-red-500'>*</span></label>
						<input
							value={price}
							onChange={(e) => setPrice(e.target.value)}
							type="text"
							id="price"
							className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2
					focus:ring-green-400 transition-all'
							placeholder='$ 00:00' />
					</div>

					<div className='flex flex-col sm:flex-row items-center gap-5'>
						<label
							className='cursor-pointer flex items-center justify-center gap-2 bg-green-50 text-green-700
							font-semibold border border-green-200 rounded-xl px-6 py-3 hover:bg-green-100 transition-all
							w-full sm:w-auto'
							htmlFor="image"
						> <Upload className='w-5 h-5'></Upload> Uplode image</label>
						<input
							onChange={handelImageChange}
							type="file"
							accept='image/*'
							id="image"
							hidden
						/>
						{
							preview && <Image
								className='rounded-xl shadow-xl border border-gray-200 object-cover'
								src={preview} width={100} height={100} alt="image"
							></Image>
						}
					</div>

					<motion.button
						whileHover={{ scale: 1.02 }}
						whileTap={{ scale: 0.9 }}
						disabled={loading}
						className='mt-4 w-full bg-linear-to-r from-green-500 to-green-700 text-white font-semibold
					py-3 rounded-xl shadow-lg hover:shadow-xl disabled:opacity-60 transition-all flex items-center
					justify-center gap-2'
					>
						{
							loading ? <Loader className='w-5 h-5 animate-spin'></Loader> : "Add Grocery"
						}
					</motion.button>
				</form>

			</motion.div>
		</div>
	)
}

export default AddGrocery
