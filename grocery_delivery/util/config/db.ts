import mongoose from "mongoose";

const mongodbUrl = process.env.MONGO_URI

if(!mongodbUrl){
    throw new Error("db error")
}


let cached = global.mongoose

if(!cached){
    cached = global.mongoose = {conn: null , promise: null}
}

const connectDb = async()=> {
    if(cached.conn) return cached.conn

    if(!cached.promise){
        cached.promise = mongoose.connect(mongodbUrl)
        .then((conn) => conn.connection)
    }

    try {
        const conn = await cached.promise
        return conn
    } catch (error : unknown) {
        if(error instanceof Error){
            throw new Error(error.message)
        }else{
            throw new Error(error as any)
        }
    }
}

export { connectDb } 