import { connectDb } from '@/util/config/db'
import CategorySlider from '../Home-component/Category'
import HeroSection from '../Home-component/HeroSection'
import { Grocery } from '@/util/model/grocery.model'
import GroceryItemCart from '../Home-component/GroceryItemCart'

const UserDasboard = async () => {
  await connectDb()
  const withOutStringGroceries = await Grocery.find({}).lean()

  const groceries = JSON.parse(JSON.stringify(withOutStringGroceries))


  return (
    <>
      <HeroSection></HeroSection>
      <CategorySlider></CategorySlider>
      <div className='w-[90%] md:w-[80%] mx-auto mt-10'>
        <h2 className='text-2xl md:text-3xl font-bold text-green-700
        mb-6 text-center'
        >Popular Grocery Items</h2>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6'>
          {
          groceries.map((item: any) => {
            return <GroceryItemCart key={item._id} item={item}></GroceryItemCart>
          })
        }

      </div>
      </div>
    </>
  )
}

export default UserDasboard
