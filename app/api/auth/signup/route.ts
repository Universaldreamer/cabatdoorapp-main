// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { generateToken } from '@/lib/jwt';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();

    const { name, email, password, phone, role } = body;

    // Validate required fields
    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        {
          success: false,
          error: 'All fields are required',
        },
        { status: 400 }
      );
    }

    // Check if user already exists - Use type assertion
    const existingEmailUser = await (User as any).findOne({ email });
    if (existingEmailUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'User with this email already exists',
        },
        { status: 400 }
      );
    }

    // Check if phone number already exists
    const existingPhoneUser = await (User as any).findOne({ phone });
    if (existingPhoneUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'User with this phone number already exists',
        },
        { status: 400 }
      );
    }

    // Create user (only allow admin creation if no admin exists yet) - Use type assertion
    const adminCount = await (User as any).countDocuments({ role: 'admin' });
    const userRole = role === 'admin' && adminCount === 0 ? 'admin' : 'user';

    // Use type assertion for create
    const user = await (User as any).create({
      name,
      email,
      password,
      phone,
      role: userRole,
    });

    // Generate JWT token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    // Return user data without password
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isActive: user.isActive,
    };

    const response = NextResponse.json(
      {
        success: true,
        data: {
          user: userResponse,
          token,
        },
        message: 'User registered successfully',
      },
      { status: 201 }
    );

    // Set token in cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('Error registering user:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to register user',
      },
      { status: 500 }
    );
  }
}