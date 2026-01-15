import { auth } from '@/auth'
import AdminDasBoard from '@/util/components/Home/AdminDasBoard'
import DeliveryBoyDasBoard from '@/util/components/Home/DeliveryBoy'
import EditRoleMobile from '@/util/components/Home-component/EditRoleMobile'
import NaveBar from '@/util/components/Home-component/Nave'
import UserDasboard from '@/util/components/Home/UserDasboard'
import { connectDb } from '@/util/config/db'
import { User } from '@/util/model/user.model'
import { redirect } from 'next/navigation'
import GeoUpdate from '@/util/components/other-component/GeoUpdate'
import DeliveryBoy from '@/util/components/Home/DeliveryBoy'

const page = async () => {

  await connectDb()
  const session = await auth()
  const user = await User.findById(session?.user?.id)

  if(!user){
      redirect("/login")
  }

  const InComplete =  !user.mobile || !user.role || (!user.mobile && user.role =="user")

  if(InComplete){
        return <EditRoleMobile></EditRoleMobile>
  }
  const plainUser = JSON.parse(JSON.stringify(user))
  return (
    <>
      <NaveBar user={plainUser}></NaveBar>
      <GeoUpdate userId={plainUser._id}></GeoUpdate>
      {
         user.role == "user" 
         ?  
         <UserDasboard></UserDasboard>
         : user.role == "deliveryBoy" 
         ? 
         <DeliveryBoy></DeliveryBoy>
         : <AdminDasBoard></AdminDasBoard>
      }
    </>
  )
}

export default page

