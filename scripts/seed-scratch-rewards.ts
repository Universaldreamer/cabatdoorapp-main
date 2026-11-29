import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, '..', '.env') });

const ScratchRewardSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    rewardItems: [{
      itemName: String,
      quantity: Number,
    }],
    probability: Number,
    isEnabled: Boolean,
    expiryDays: Number,
    imageUrl: String,
  },
  { timestamps: true }
);

async function seedScratchRewards() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI is not defined');
  }

  await mongoose.connect(MONGODB_URI);

  const ScratchReward =
    mongoose.models.ScratchReward ||
    mongoose.model('ScratchReward', ScratchRewardSchema);

  const existingRewards = await ScratchReward.countDocuments({});

  if (existingRewards > 0) {
    console.log(`Scratch rewards already exist: ${existingRewards}`);
    await mongoose.disconnect();
    return;
  }

  await ScratchReward.insertMany([
    {
      title: '₹50 Cashback',
      description: 'Enjoy cashback on your next ride.',
      rewardItems: [{ itemName: 'Cashback Voucher', quantity: 1 }],
      probability: 50,
      isEnabled: true,
      expiryDays: 30,
    },
    {
      title: '10% Discount Voucher',
      description: 'Use this on your next CabAtDoor booking.',
      rewardItems: [{ itemName: 'Discount Voucher', quantity: 1 }],
      probability: 35,
      isEnabled: true,
      expiryDays: 30,
    },
    {
      title: 'Free Airport Pickup Upgrade',
      description: 'Complimentary upgrade on your next airport ride.',
      rewardItems: [{ itemName: 'Airport Upgrade', quantity: 1 }],
      probability: 15,
      isEnabled: true,
      expiryDays: 45,
    },
  ]);

  console.log('Default scratch rewards created successfully.');
  await mongoose.disconnect();
}

seedScratchRewards().catch(async (error) => {
  console.error('Failed to seed scratch rewards:', error);
  await mongoose.disconnect();
  process.exit(1);
});
