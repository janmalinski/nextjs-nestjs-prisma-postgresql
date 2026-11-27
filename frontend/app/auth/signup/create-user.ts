'use server';

import { API_URL } from "@/app/constants/api";
import { getErrorMessage } from "@/app/util/errors";
import { redirect } from "next/navigation";

export default async function createUser(_prevState: any, formData: FormData) {
    const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        body: formData
    });
    const parsedRes = await res.json();
    if (!res.ok) {
        const messages = (Array.isArray(parsedRes.message) ? parsedRes.message : [parsedRes.message]).filter(Boolean);
        const email = messages.filter((message: string) => message.toLowerCase().includes("email"));
        const password = messages.filter((message: string) => message.toLowerCase().includes("password"));

        return {
            email: getErrorMessage({ message: email.length ? email : password.length ? [] : messages }),
            password: password.length ? getErrorMessage({ message: password }) : "",
        };
    }
    redirect("/");
}