import { ArrowLeft, EyeIcon, EyeOff, KeyRound, Leaf, Loader2, LogIn, Mail, User } from 'lucide-react'
import { motion } from 'motion/react'
import React from 'react'
import Image from 'next/image'
import googleImage from "@/util/public/2a5758d6-4edb-4047-87bb-e6b94dbbbab0-cover.png"
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

type RegisterProps = {
	setStep: (open: boolean) => void
}

const RegisterForm: React.FC<RegisterProps> = ({ setStep }) => {

	const [name, setName] = React.useState("")
	const [email, setEmail] = React.useState("")
	const [password, setPassword] = React.useState("")
	const [showPassword, setShowPassword] = React.useState<boolean>(false)
	const [isLoading, setIsLoading] = React.useState<boolean>(false)
	const router = useRouter()
	const handelSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setIsLoading(true)
		try {

			const result = await axios.post("/api/auth/register", { name, email, password })
			setIsLoading(false)
			setName("")
			setEmail("")
			setPassword("")
			router.push("/login")
			console.log(result)
		} catch (error) {
			console.log("register error from frontend : ", error)
			setIsLoading(false)
		}
	}

	return (
		<div
			className='flex flex-col items-center justify-center min-h-screen px-6 
    py-10 bg-white'
		>
			<div
				className='absolute top-6 left-6 flex items-center gap-2 text-green-700
     hover:text-green-800 transition-colors cursor-pointer'
				onClick={() => setStep(false)}
			>
				<ArrowLeft className='w-5 h-5'></ArrowLeft>
				<span className='font-medium'>Back</span>
			</div>

			<motion.h1
				initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
				className='text-4xl font-extrabold text-green-700 mb-2'
			>
				Create Account
			</motion.h1>
			<p className='text-gray-600 mb-8 flex items-center
		'>Join Snapcart today <Leaf className='w-5 h-5 text-green-600'></Leaf></p>

			<motion.form
				onSubmit={handelSubmit}
				initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}
				className='flex flex-col gap-5 w-full max-w-sm'>

				<div className='relative'>
					<User className='absolute left-3 top-3.5 w-5 h-5 text-gray-400'></User>
					<input type="text"
						placeholder="Your  Name"
						className='w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-gray-800 
								focus:ring-2 focus:ring-green-500 focus:outline-none'
						onChange={(e) => setName(e.target.value)}
						value={name}
					/>
				</div>
				<div className='relative'>
					<Mail className='absolute left-3 top-3.5 w-5 h-5 text-gray-400' />
					<input type="text"
						placeholder="Your  Email"
						className='w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-gray-800 
								focus:ring-2 focus:ring-green-500 focus:outline-none'
						onChange={(e) => setEmail(e.target.value)}
						value={email}
					/>
				</div>
				<div className='relative'>
					<KeyRound className='absolute left-3 top-3.5 w-5 h-5 text-gray-400' />
					<input type={showPassword ? "text" : "password"}
						placeholder="Your  Password"
						className='w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-gray-800 
								focus:ring-2 focus:ring-green-500 focus:outline-none'
						onChange={(e) => setPassword(e.target.value)}
						value={password}
					/>
					{
						showPassword ? <EyeOff
							className='absolute right-3 top-3.5 w-5 h-5 text-gray-500 cursor-pointer'
							onClick={() => setShowPassword(!showPassword)} ></EyeOff>
							: <EyeIcon
								className='absolute right-3 top-3.5 w-5 h-5 text-gray-500 cursor-pointer'
								onClick={() => setShowPassword(!showPassword)}></EyeIcon>
					}
				</div>

				{

					(() => {
						const formValidation = name !== "" && email !== "" && password !== ""
						return <button
							disabled={!formValidation || isLoading}
							className={
								` w-full font-semibold py-3 rounded-xl transition-all duration-200 shadow-md inline-flex
												 items-center justify-center gap-2 ${formValidation ? "bg-green-600 hover:bg-green-700 text-white"
									: "bg-gray-300 text-gray-500 cursor-not-allowed"
								}
												`
							}
						>
							{
								isLoading ? <Loader2 className='w-5 h-5 animate-spin text-green-600'></Loader2> : "Register"
							}
						</button>
					})()
				}

				<div className='flex items-center gap-2 text-gray-400 text-sm mt-2'>
					<span className='flex-1 h-px bg-gray-200'></span>
					OR
					<span className='flex-1 h-px bg-gray-200'></span>
				</div>

				<div
					className='w-full flex items-center justify-center gap-3 border border-gray-300
					 hover:bg-gray-50 py-3 rounded-xl text-gray-700 font-medium transition-all duration-200'
					onClick={() => signIn("google", { callbackUrl: "/" })}
				>
					<Image alt='googl.png' src={googleImage} width={30} height={30}></Image>
					Continue wiht Google
				</div>


			</motion.form>

			<p
				onClick={() => router.push("/login")}
				className='text-gray-600 mt-6 text-sm flex items-center gap-1 cursor-pointer'
			>
				Already have an account ? <LogIn className='w-4 h-4' /> <span className='text-green-600'>Sing in </span>
			</p>
		</div>
	)
}

export default RegisterForm
