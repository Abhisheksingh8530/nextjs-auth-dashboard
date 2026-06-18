import { AUTH_TOKEN, MOCK_USER} from "@/app/lib/auth";
import { NextResponse } from "next/server";

// import { MOCK_USER, AUTH_TOKEN } from "../../../lib/auth";

export async function POST(request: Request) {
  const body = await request.json();

  const { email, password } = body;

  if (
    email === MOCK_USER.email &&
    password === MOCK_USER.password
  ) {
    return NextResponse.json({
      success: true,
      token: AUTH_TOKEN,
    });
  }

  return NextResponse.json(
    {
      success: false,
      message: "Invalid credentials",
    },
    {
      status: 401,
    }
  );
}