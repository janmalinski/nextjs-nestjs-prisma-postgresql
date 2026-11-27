"use server";

import { API_URL } from "@/app/constants/api";
import { redirect } from "next/navigation";

export default async function createUser(_prevState: { error: string }, formData: FormData) {
  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    body: formData,
  });
  const parsedRes = await res.json();
  if (!res.ok) {
    const message = Array.isArray(parsedRes.message)
      ? parsedRes.message.join(", ")
      : parsedRes.message;
    return { error: message || "Could not create user" };
  }
  redirect("/");
}
