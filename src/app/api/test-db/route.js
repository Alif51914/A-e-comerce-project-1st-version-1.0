// import { MongoClient } from "mongodb";

// const uri = process.env.MONGODB_URI;
// let client;
// let clientPromise;

// if (!clientPromise) {
//   client = new MongoClient(uri);
//   clientPromise = client.connect();
// }

// export async function GET() {
//   try {
//     const conn = await clientPromise;
//     const db = conn.db("ahnaf");
//     const collections = await db.listCollections().toArray();

//     return new Response(
//       JSON.stringify({
//         message: "MongoDB Connected!",
//         collections: collections.map(c => c.name),
//       }),
//       { status: 200 }
//     );
//   } catch (error) {
//     return new Response(
//       JSON.stringify({ message: "Connection failed", error: error.message }),
//       { status: 500 }
//     );
//   }
// }





// import connectDB from "@/config/database";

// export async function GET() {
//   try {
//     // ডাটাবেস কানেক্ট করি
//     const conn = await connectDB();

//     // কানেকশন স্ট্যাটাস চেক করি
//     const dbStatus = {
//       success: true,
//       message: "✅ MongoDB Connected Successfully with Mongoose!",
//       database: conn.connection.name,
//       host: conn.connection.host,
//       collections: await conn.connection.db.listCollections().toArray()
//         .then(collections => collections.map(c => c.name))
//     };

//     return Response.json(dbStatus, { status: 200 });

//   } catch (error) {
//     return Response.json({
//       success: false,
//       message: "❌ Connection Failed!",
//       error: error.message
//     }, { status: 500 });
//   }
// }