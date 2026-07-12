import { NextResponse } from 'next/server';
import connectDB from '@/config/database';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    await connectDB();

    const { name, email, password, phone, role } = await request.json();

    // ভ্যালিডেশন
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'নাম, ইমেইল এবং পাসওয়ার্ড প্রয়োজন' },
        { status: 400 }
      );
    }

    // পাসওয়ার্ড মিনিমাম লেন্থ চেক
    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে' },
        { status: 400 }
      );
    }

    // ইউজার আছে কিনা চেক
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'এই ইমেইল ইতিমধ্যে রেজিস্টার করা আছে' },
        { status: 409 }
      );
    }

    // পাসওয়ার্ড হ্যাশ
    const hashedPassword = await bcrypt.hash(password, 10);

    // ইউজার তৈরি
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone: phone || '',
      role: role || 'user'
    });

    // JWT_SECRET চেক
    if (!process.env.JWT_SECRET) {
      console.error('JWT_SECRET not defined in .env');
      return NextResponse.json(
        { success: false, message: 'সার্ভার কনফিগারেশন ত্রুটি' },
        { status: 500 }
      );
    }

    // টোকেন তৈরি (অটো লগইনের জন্য)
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
      message: 'রেজিস্ট্রেশন সফল',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role || 'user',
        phone: user.phone || '',
      },
    }, { status: 201 });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 604800, // 7 days
      path: '/',
    });

    return response;

  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      { success: false, message: 'সার্ভার ত্রুটি: ' + error.message },
      { status: 500 }
    );
  }
}