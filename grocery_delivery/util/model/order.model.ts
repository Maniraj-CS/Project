import mongoose from "mongoose"
import { Schema } from "mongoose";
import { IGrocery } from "./grocery.model";
import { IUser } from "./user.model";
import { IDeliveryAssignment } from "./deliveayAssignment";

export interface IOrder {
	_id?: mongoose.Types.ObjectId
	user: IUser
	items: [{
		grocery:  IGrocery
		quantity: number
	}]
	isPaid: boolean
	totalAmount: number
	paymentMethod: "cod" | "online"
	address: {
		fullName: string
		city: string
		state: string
		fullAddress: string
		mobile: string
		latitude: number
		longitude: number
	},
	assignedDeliveryBoy?: IUser
	assignement?:IDeliveryAssignment | null
	status: "pending" | "out of delivery" | "delivered"
	createdAt?: Date
	updatedAt?: Date
}


const OrderSchema = new Schema<IOrder>(
	{
		user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		items: [
			{
				grocery: {
					type: Schema.Types.ObjectId,
					ref: "Grocery",
					required: true,
				},
				quantity: {
					type: Number,
					required: true,
				},
			},
		],
		isPaid:{
    type:Boolean,
				default: false
		},
		totalAmount: {
			type: Number,
			required: true,
		},
		paymentMethod: {
			type: String,
			enum: ["cod", "online"],
			required: true,
		},
		address: {
			fullName: {
				type: String,
				required: true
			},
			city: {
				type: String,
				required: true
			},
			state: {
				type: String,
				required: true
			},
			fullAddress: {
				type: String,
				required: true
			},
			mobile: {
				type: String,
				required: true
			},
			longitude: {
				type: Number,
				required: true
			},
			latitude: {
				type: Number,
				required: true
			}
		},
		status: {
			type: String,
			enum: ["pending", "out of delivery", "delivered"],
			default: "pending",
		},
		assignedDeliveryBoy:{
			type: Schema.Types.ObjectId,
			ref:"User"
		},
		assignement:{
			type: Schema.Types.ObjectId,
			ref:"User",
			default: null
		}
	},
	{ timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export { Order }