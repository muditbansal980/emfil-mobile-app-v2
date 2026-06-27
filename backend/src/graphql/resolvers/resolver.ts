import { db } from "../../../kysely/database.js";
type User = {
  Id: string;
  Email: string;
  Username: string;
  Password: string;
}
type LoginInput = {
  Username: string;
  Password: string;
}
export const resolvers = {
  Query: {
    register: async () => {
      return "Register successful";
    },
    login: async () => {
      return "Login successful";
    },
  },

  Mutation: {
    createUser: async (_: unknown, args: User) => {
      console.log("args are", args);
      const Id = crypto.randomUUID();
      const user = {
        Username: args.Username,
        Email: args.Email,
        Password: args.Password,
      };
      await db.insertInto("User").values({
        Id: Id,
        Username: user.Username,
        Email: user.Email,
        Password: user.Password,
      }).execute();
      console.log("data inserted successfully");
      return user;
    },
    checkuser: async (_parent: unknown, args: LoginInput) => {
      console.log("args are", args);
      console.log("args are", args.Username, args.Password);
      const user = await db.selectFrom("User").selectAll().where("Username", "=", args.Username).execute();
      console.log("user is", user);
      if (user.length === 0) {
        throw new Error("User not found");
      }
      console.log("user[0].password is", user[0]!.Password, "args.password is", args.Password);
      if (user[0]!.Password !== args.Password) {
        throw new Error("Invalid password");
      }
      return user[0];
    }
  },
};