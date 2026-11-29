import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import ScratchReward from '@/models/ScratchReward';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const rewards = await ScratchReward.find({});
        return NextResponse.json({ success: true, data: rewards });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch rewards' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();
        const reward = await ScratchReward.create(body);
        return NextResponse.json({ success: true, data: reward }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function PUT(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();
        const { _id, ...updateData } = body;
        const reward = await ScratchReward.findByIdAndUpdate(_id, updateData, { new: true });
        return NextResponse.json({ success: true, data: reward });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        await ScratchReward.findByIdAndDelete(id);
        return NextResponse.json({ success: true });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
