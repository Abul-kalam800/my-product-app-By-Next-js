import dbconnect from "@/database/dbconnect";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";

export const providerOptions = {
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. 'Sign in with...')
      name: "Credentials",
      // The credentials is used to generate a suitable form on the sign in page.
      // You can specify whatever fields you are expecting to be submitted.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        name: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
        // email: { label: "Email", type: "email" },
      },
      async authorize(credentials, req) {
        console.log("Creadials", credentials);
        const { name, password } = credentials;
        const user = await dbconnect("User_list").findOne({ name });
        const isPasswordOk = password == user.password;

        // const user = { id: 1, name: 'J Smith', email: 'jsmith@example.com' }

        // If no error and we have user data, return it
        if (isPasswordOk) {
          return user;
        } else {
          return null;
        }
        // Return null if user data could not be retrieved
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (account) {
        try {
          const { name, email: User_email, image } = user;
          const { provider, providerAccountId } = account;
          const payload = {
            name,
            User_email,
            image,
            provider,
            providerAccountId,
          };
          console.log(payload);

          const userCollection = dbconnect("User_list");
          const existUser = await userCollection.findOne({ providerAccountId });
          if(!existUser){
            userCollection.insertOne(payload)
          }
        } catch (error) {
          console.log(error)
          return false;
        }
      }

      return true;
    },

    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.name = token.name;
        session.user.role = token.role;
      }
      return session;
    },
  },
};
const handler = NextAuth(providerOptions);

export { handler as GET, handler as POST };
