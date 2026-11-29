import mongoose, { Schema, Document } from 'mongoose';

export interface IScratchReward extends Document {
    title: string;
    description: string;
    rewardItems: { itemName: string; quantity: number }[];
    probability: number; // Percentage 0-100
    isEnabled: boolean;
    expiryDays: number;
    imageUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}

const ScratchRewardSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        rewardItems: [{
            itemName: { type: String, required: true },
            quantity: { type: Number, default: 1 }
        }],
        probability: { type: Number, required: true, min: 0, max: 100 },
        isEnabled: { type: Boolean, default: true, index: true },
        expiryDays: { type: Number, default: 30 },
        imageUrl: { type: String },
    },
    { timestamps: true }
);

const ScratchReward = (mongoose.models.ScratchReward as mongoose.Model<IScratchReward>) || mongoose.model<IScratchReward>('ScratchReward', ScratchRewardSchema);
export default ScratchReward;
