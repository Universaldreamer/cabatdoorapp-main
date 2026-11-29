import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ScratchCard from '@/models/ScratchCard';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const { cardId, userId } = await req.json();

        const card = await ScratchCard.findOne({ _id: cardId, userId });
        if (!card) {
            return NextResponse.json({ success: false, error: 'Card not found' }, { status: 404 });
        }

        if (card.status !== 'ASSIGNED') {
            return NextResponse.json({ success: false, error: 'Card already scratched or expired' }, { status: 400 });
        }

        card.status = 'SCRATCHED';
        card.scratchedAt = new Date();
        await card.save();

        return NextResponse.json({ success: true, data: card });
    } catch (error) {
        console.error('Error scratching card:', error);
        return NextResponse.json({ success: false, error: 'Failed to scratch card' }, { status: 500 });
    }
}
