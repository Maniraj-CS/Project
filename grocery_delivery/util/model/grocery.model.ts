import mongoose from "mongoose";


export interface IGrocery{
    _id?: mongoose.Types.ObjectId
    name: string,
    category: string,
    price : string,
    unite: string,
    image: string,
    createdAt?:Date,
    updatedAt?: Date
}

const grocerySchema = new mongoose.Schema<IGrocery>(
    {
        name: { type: String, required: true },
        category: { 
            type: String, 
            required: true, 
            enum:[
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
        },
        price: { type: String, required: true  },
        unite: { 
            type: String, 
            required: true ,
            enum:["kg","g","liter","ml","pice","pack"]
        },
        image: { type: String, required: true },
    },
    { timestamps: true }
);

const Grocery = mongoose.models.Grocery<IGrocery> 
               || mongoose.model<IGrocery>("Grocery", grocerySchema);

export { Grocery }