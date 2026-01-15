import mongoose from "mongoose";
import { IOrder } from "./order.model";
import { IUser } from "./user.model";

export interface IDeliveryAssignment{
  _id?: mongoose.Types.ObjectId
  order: IOrder
  brodcastedTo: IUser[]
  assignedTo: IUser | null
  status: "broadcasted" | "assigned" | "completed"
  acceptedAt: Date
  createdAt?: Date
  updatedAt?: Date
}

const deliveryAssignmentSchema = new mongoose.Schema<IDeliveryAssignment>(
    {
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order",
            required: true
        },
        brodcastedTo: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            },
        ],
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        status: {
            type: String,
            enum: ["broadcasted", "assigned", "completed"],
            default: "broadcasted",
        },
        acceptedAt: Date,
    },
    { timestamps: true }
);

export const DeliveryAssignment = mongoose.models.DeliveryAssignment || 
 mongoose.model<IDeliveryAssignment>( "DeliveryAssignment",deliveryAssignmentSchema );