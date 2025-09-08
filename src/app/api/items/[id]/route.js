import dbconnect from "@/database/dbconnect";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
  const p = await params;
  console.log("params is", p);
  const result = await dbconnect("Product_data").findOne({
    _id: new ObjectId(p.id),
  });
  return Response.json(result);
}
export async function PATCH(req, { params }) {
  const p = await params;
  const filter = { _id: new ObjectId(p.id) };
  const postData = await req.json();

  const updatData = await dbconnect("Product_data").updateOne(
    filter,
    { $set: { ...postData } },
    { upsert: true }
  )

  return Response.json(updatData);
}
