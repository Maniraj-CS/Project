import { v2 as cloudinay } from "cloudinary"

cloudinay.config({
    cloud_name:process.env.CLOUDINAY_NAME as string,
    api_key:process.env.CLOUDINARY_API_KEY as string,
    api_secret: process.env.CLOUDINARY_API_SECRET as string
})

const uplodeOnCloudinary = async (file : Blob): Promise<string | null> => {
    
    try {

        if(!file){
            return null;
        }

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        return new Promise((resolve , reject ) => {
            const uploadStream = cloudinay.uploader.upload_stream(
                { resource_type:"auto"},
                (error , result) => {
                    if(error) reject(error)
                    else resolve(result?.secure_url ?? null)
                },   
            )

            uploadStream.end(buffer)
            
        })
        
    } catch (error) {
        
        console.log(error)
        return null
    }
}

export { uplodeOnCloudinary }