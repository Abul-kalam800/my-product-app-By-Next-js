const { MongoClient, ServerApiVersion } = require("mongodb");
function dbconnect(dbcollecionName) {
  const uri = process.env.MONGODB_URL;

  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
  return client.db(process.env.DB_USERNAME).collection(dbcollecionName)
}
export default dbconnect;