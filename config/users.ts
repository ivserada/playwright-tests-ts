export interface UserCredentials {
  username: string;
  password: string;
}

export const users: Record<"standardUser" | "lockedOutUser", UserCredentials> = {
  standardUser: {
    username: "standard_user",
    password: process.env.STANDARD_USER_PASSWORD ?? "",
  },
  lockedOutUser: {
    username: "locked_out_user",
    password: process.env.LOCKED_OUT_USER_PASSWORD ?? "",
  },
};
