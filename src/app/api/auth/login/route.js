import { NextResponse } from 'next/server';
import connectDB from '@/config/database';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    await connectDB();

    const { email, password } = await request.json();

    // ভ্যালিডেশন
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email এবং password প্রয়োজন' },
        { status: 400 }
      );
    }

    // ইউজার খুঁজুন
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'ইমেইল বা পাসওয়ার্ড ভুল' },
        { status: 401 }
      );
    }

    // পাসওয়ার্ড চেক
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, message: 'ইমেইল বা পাসওয়ার্ড ভুল' },
        { status: 401 }
      );
    }

    // JWT_SECRET চেক
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET not defined in .env');
      return NextResponse.json(
        { success: false, message: 'সার্ভার কনফিগারেশন ত্রুটি' },
        { status: 500 }
      );
    }

    // টোকেন তৈরি
    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || 'user'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // ✅ Cookie তে Token Set করুন
    const response = NextResponse.json({
      success: true,
      message: 'লগইন সফল',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || 'user',
      },
    }, { status: 200 });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 604800, // 7 days
      path: '/',
    });

    return response;

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'সার্ভার ত্রুটি: ' + error.message },
      { status: 500 }
    );
  }
}