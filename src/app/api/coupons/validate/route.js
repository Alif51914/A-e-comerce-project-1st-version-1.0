import { NextResponse } from "next/server";
import connectDB from "@/config/database";
import Coupon from "@/models/Coupon";

export async function POST(request) {
  try {
    const { code, cartTotal, productIds, categoryIds } = await request.json();
    await connectDB();

    if (!code) {
      return NextResponse.json({ error: "কুপন কোড দিন" }, { status: 400 });
    }

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      isActive: true,
    });

    if (!coupon) {
      return NextResponse.json(
        { valid: false, error: "Invalid কুপন কোড" },
        { status: 404 }
      );
    }

    // Expiry check
    if (new Date(coupon.expiryDate) < new Date()) {
      return NextResponse.json(
        { valid: false, error: "কুপন মেয়াদ শেষ" },
        { status: 400 }
      );
    }

    // Max uses check
    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json(
        { valid: false, error: "কুপন ব্যবহারের সীমা শেষ" },
        { status: 400 }
      );
    }

    // Min order check
    if (cartTotal < coupon.minOrderAmount) {
      return NextResponse.json(
        {
          valid: false,
          error: `ন্যূনতম ${coupon.minOrderAmount} টাকার অর্ডার প্রয়োজন`,
        },
        { status: 400 }
      );
    }

    // Applicable check
    if (coupon.applyTo === "specific_products") {
      const hasProduct = productIds?.some((id) =>
        coupon.productIds.map((p) => p.toString()).includes(id)
      );
      if (!hasProduct) {
        return NextResponse.json(
          { valid: false, error: "এই কুপন আপনার প্রোডাক্টের জন্য নয়" },
          { status: 400 }
        );
      }
    }

    if (coupon.applyTo === "specific_categories") {
      const hasCategory = categoryIds?.some((id) =>
        coupon.categoryIds.map((c) => c.toString()).includes(id)
      );
      if (!hasCategory) {
        return NextResponse.json(
          { valid: false, error: "এই কুপন আপনার ক্যাটাগরির জন্য নয়" },
          { status: 400 }
        );
      }
    }

    // Calculate discount
    let discountAmount = 0;
    if (coupon.discountType === "fixed") {
      discountAmount = coupon.discountValue;
    } else {
      discountAmount = (cartTotal * coupon.discountValue) / 100;
    }

    return NextResponse.json({
      valid: true,
      data: {
        couponId: coupon._id,
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discountAmount,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}