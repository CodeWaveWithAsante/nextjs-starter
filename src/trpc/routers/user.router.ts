import { userService } from "@/server/user";
import { createTRPCRouter, protectedProcedure } from "../init";

export const userRouter = createTRPCRouter({
  getAccount: protectedProcedure.query(async () => {
    return userService.getAccount();
  }),
  getSessions: protectedProcedure.query(async () => {
    return userService.getSessions();
  }),
  //   UPDATE MUTATION EXAMPLE
  //   updateUser: protectedProcedure
  //     .input(
  //       z.object({
  //         name: z.string(),
  //         userId: z.string(),
  //       }),
  //     )
  //     .mutation(async ({ ctx, input }) => {
  //       // return userService.updateUser(input)
  //     }),
});
