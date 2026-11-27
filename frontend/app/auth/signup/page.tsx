"use client";

import { Button, Link, Stack, TextField } from "@mui/material";
import NextLink from "@/components/Link";
import { useActionState, useState } from "react";
import createUser from "./create-user";

export default function Signup() {
  const [state, formAction] = useActionState(createUser, { email: "", password: "" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form action={formAction}>
      <Stack spacing={2} className="w-full max-w-xs">
        <TextField
          name="email"
          label="Email"
          variant="outlined"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={!!state.email}
          helperText={state.email}
        />
        <TextField
          name="password"
          label="Password"
          variant="outlined"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={!!state.password}
          helperText={state.password}
        />
        <Button type="submit" variant="contained">
          Signup
        </Button>
        <Link component={NextLink} href="/auth/login" className="self-center">
          Login
        </Link>
      </Stack>
    </form>
  );
}
