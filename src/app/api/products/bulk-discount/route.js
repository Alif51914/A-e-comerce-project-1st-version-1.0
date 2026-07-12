import connectDB from "@/config/database";

export async function POST(request) {
  try {
    const body = await request.json();
    const { applyTo, categorySlug, discountType, discountValue, startDate, endDate } = body;

    if (!applyTo || !discountType || !discountValue) {
      return Response.json({ error: "সব তথ্য পূরণ করুন" }, { status: 400 });
    }

    const conn = await connectDB();
    const db = conn.connection.db;

    // Filter তৈরি
    let filter = {};
    if (applyTo === "specific_category" && categorySlug) {
      filter.category = categorySlug;
    }

    // সব পণ্য খুঁজুন
    const products = await db.collection("products").find(filter).toArray();

    if (products.length === 0) {
      return Response.json({ error: "কোনো পণ্য পাওয়া যায়নি" }, { status: 404 });
    }

    // প্রতিটি পণ্যে ডিসকাউন্ট আপডেট
    let updatedCount = 0;
    for (const product of products) {
      let discountPrice = product.price;

      if (discountType === "percentage") {
        discountPrice = product.price - (product.price * Number(discountValue)) / 100;
      } else if (discountType === "fixed") {
        discountPrice = product.price - Number(discountValue);
      }

      if (discountPrice < 0) discountPrice = 0;

      await db.collection("products").updateOne(
        { _id: product._id },
        {
          $set: {
            discountType: discountType,
            discountValue: Number(discountValue),
            discountPrice: Math.round(discountPrice),
            discountStartDate: startDate ? new Date(startDate) : null,
            discountEndDate: endDate ? new Date(endDate) : null,
            updatedAt: new Date(),
          },
        }
      );
      updatedCount++;
    }

    return Response.json({
      success: true,
      message: `${updatedCount} টি পণ্যে ডিসকাউন্ট প্রয়োগ হয়েছে`,
      updatedCount,
    });
  } catch (error) {
    console.error("Bulk Discount Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    const { applyTo, categorySlug } = body;

    const conn = await connectDB();
    const db = conn.connection.db;

    let filter = {};
    if (applyTo === "specific_category" && categorySlug) {
      filter.category = categorySlug;
    }

    const result = await db.collection("products").updateMany(filter, {
      $set: {
        discountType: null,
        discountValue: 0,
        discountPrice: null,
        discountStartDate: null,
        discountEndDate: null,
        updatedAt: new Date(),
      },
    });

    return Response.json({
      success: true,
      message: `${result.modifiedCount} টি পণ্য থেকে ডিসকাউন্ট সরানো হয়েছে`,
    });
  } catch (error) {
    console.error("Remove Discount Error:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}