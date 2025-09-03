import express from "express";
import bcrypt from "bcrypt";
import { z } from "zod";

const app = express();
app.use(express.json());

type User = {
  id: number;
  username: string;
  hpassword: any;
};
const users: User[] = [];
let userIdCounter = 1;

app.post("/home", async () => {});

app.post("/signup", async (req, res) => {
  const requiredBody = z.object({
    username: z.string().min(4).max(24),
    password: z
      .string()
      .min(5)
      .max(30)
      .regex(/[A-Z]/, "password must contain a upper case letter")
      .regex(/[a-z]/, "password must contain a lower case letter")
      .regex(/[!@#$%^&*()<>?:]/, "password mst contain a special letter"),
  });

  const parsedData = requiredBody.safeParse(req.body);
  if (!parsedData) {
    res.json({
      error: "parsing error",
    });
  }

  const { username, password } = req.body;
  const hpassword = await bcrypt.hash(password, 5);

  const user: User = { id: userIdCounter++, username, hpassword };
  users.push(user);
  console.log(users)
  res.json({
    message: "you signed up!!"
  })
});

app.post("/signin", async () => {});

app.post("/protected", async () => {});

app.listen(3000, () => {
    console.log("server running on port 3000")
})