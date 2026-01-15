import { connectDb } from "@/util/config/db";
import { User } from "@/util/model/user.model";
import { NextRequest, NextResponse } from "next/server";



async function POST(req : NextRequest) {
    try {

        await connectDb()
        const { userId , location } = await req.json()

        if(!userId){
            return NextResponse.json({
                "message":"user not found"
            }, {status : 400 })
        }

        const user = await User.findByIdAndUpdate(userId , {
            location
        })

        if(!userId){
            return NextResponse.json({
                "message":"user not found"
            }, {status : 400 })
        }
        
        return NextResponse.json({
            message:"location updated"
        } , { status : 200 })
    } catch (error) {
        return NextResponse.json({
                "message":`Oops error occure while updating location ${error}`
            }, {status : 500 })
    }
}


export { POST }