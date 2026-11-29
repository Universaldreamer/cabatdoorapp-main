import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ScratchCard from '@/models/ScratchCard';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json({ success: false, error: 'User ID required' }, { status: 400 });
        }

        const cards = await ScratchCard.find({ userId }).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, data: cards });
    } catch (error) {
        console.error('Error fetching scratch cards:', error);
        return NextResponse.json({ success: false, error: 'Failed to fetch cards' }, { status: 500 });
    }
}
