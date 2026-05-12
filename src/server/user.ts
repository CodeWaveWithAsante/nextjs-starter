import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export const userService = {
  getAccount: async () => {
    const accounts = await auth.api.listUserAccounts({
      headers: await headers(),
    });

    return accounts;
  },
  getSessions: async () => {
    const sessions = await auth.api.listSessions({
      headers: await headers(),
    });

    return sessions;
  },

//   updateUser: async(data: any)=> {
//     // update query goes here
//   }
};
