import dbconnect from "@/database/dbconnect";

export async function GET() {
  const data = await dbconnect('Product_data').find({}).toArray()

  return Response.json(data);
}
export async function POST(req) {
    const postdata = await req.json();
  const data = await dbconnect('Product_data').insertOne(postdata);

  return Response.json(data);
}
