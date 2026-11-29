import ScratchReward from '@/models/ScratchReward';
import ScratchCard from '@/models/ScratchCard';

export async function assignScratchCard(userId: string, bookingId: string) {
    const existingCard = await ScratchCard.findOne({ userId, bookingId });

    if (existingCard) {
        return existingCard;
    }

    // 1. Get all active rewards
    const rewards = await ScratchReward.find({ isEnabled: true });

    if (!rewards || rewards.length === 0) {
        console.warn(`No enabled scratch rewards found. Scratch card not assigned for booking ${bookingId}.`);
        return null;
    }

    // 2. Select a reward based on probability
    // Simple weighted random selection
    const totalProbability = rewards.reduce((sum, reward) => sum + reward.probability, 0);
    let random = Math.random() * totalProbability;
    let selectedReward = null;

    for (const reward of rewards) {
        if (random < reward.probability) {
            selectedReward = reward;
            break;
        }
        random -= reward.probability;
    }

    // Fallback if something went wrong
    if (!selectedReward) {
        selectedReward = rewards[0];
    }

    // 3. Create Scratch Card for User
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + selectedReward.expiryDays);

    const scratchCard = await ScratchCard.create({
        userId,
        bookingId,
        rewardId: selectedReward._id,
        title: selectedReward.title,
        description: selectedReward.description,
        rewardItems: selectedReward.rewardItems,
        expiryDate,
        status: 'ASSIGNED',
    });

    return scratchCard;
}
