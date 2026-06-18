import { NextRequest, NextResponse } from "next/server";
import { users } from "@/app/lib/users";

export async function GET(
  request: NextRequest
) {
  const token =
    request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json(
      {
        message: "Unauthorized",
      },
      {
        status: 401,
      }
    );
  }

  const page = Number(
    request.nextUrl.searchParams.get("page") || 1
  );

  const limit = Number(
    request.nextUrl.searchParams.get("limit") || 10
  );

  const search =
    request.nextUrl.searchParams
      .get("search")
      ?.toLowerCase() || "";

  const sortBy =
    request.nextUrl.searchParams.get("sortBy") ||
    "id";

  const order =
    request.nextUrl.searchParams.get("order") ||
    "asc";

  let filteredUsers = users.filter(
    (user) =>
      user.name
        .toLowerCase()
        .includes(search) ||
      user.email
        .toLowerCase()
        .includes(search)
  );

  filteredUsers = filteredUsers.sort(
    (a, b) => {
      const firstValue =
        a[
          sortBy as keyof typeof a
        ];

      const secondValue =
        b[
          sortBy as keyof typeof b
        ];

      if (firstValue < secondValue) {
        return order === "asc"
          ? -1
          : 1;
      }

      if (firstValue > secondValue) {
        return order === "asc"
          ? 1
          : -1;
      }

      return 0;
    }
  );

  const startIndex =
    (page - 1) * limit;

  const endIndex =
    startIndex + limit;

  const paginatedUsers =
    filteredUsers.slice(
      startIndex,
      endIndex
    );

  return NextResponse.json({
    users: paginatedUsers,
    total: filteredUsers.length,
    page,
    limit,
  });
}