import mongoose, { Schema, Document } from 'mongoose';

export interface IScratchCard extends Document {
    userId: string;
    bookingId: string;
    rewardId: mongoose.Schema.Types.ObjectId;
    title: string;
    description: string;
    rewardItems: { itemName: string; quantity: number }[];
    status: 'ASSIGNED' | 'SCRATCHED' | 'REDEEMED' | 'EXPIRED';
    expiryDate: Date;
    scratchedAt?: Date;
    redeemedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const ScratchCardSchema: Schema = new Schema(
    {
        userId: { type: String, required: true, index: true },
        bookingId: { type: String, required: true, index: true },
        rewardId: { type: Schema.Types.ObjectId, ref: 'ScratchReward', required: true },
        title: { type: String, required: true },
        description: { type: String },
        rewardItems: [{
            itemName: { type: String, required: true },
            quantity: { type: Number, default: 1 }
        }],
        status: {
            type: String,
            enum: ['ASSIGNED', 'SCRATCHED', 'REDEEMED', 'EXPIRED'],
            default: 'ASSIGNED',
            index: true
        },
        expiryDate: { type: Date, required: true },
        scratchedAt: { type: Date },
        redeemedAt: { type: Date },
    },
    { timestamps: true }
);

const ScratchCard = (mongoose.models.ScratchCard as mongoose.Model<IScratchCard>) || mongoose.model<IScratchCard>('ScratchCard', ScratchCardSchema);
export default ScratchCard;
