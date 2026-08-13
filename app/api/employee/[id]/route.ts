import { PrismaClientKnownRequestError } from "@/lib/db/generated/prisma/internal/prismaNamespace";
import { StatusCodes } from "http-status-codes";
import { prisma } from "@/lib/prisma";
import { authClient } from "@/lib/auth-client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, params: Promise<{ id: string }>) {
  const session = await authClient.getSession();
  if (
    !session ||
    !session.data?.session ||
    new Date(session.data.session.expiresAt) < new Date()
  ) {
    return new NextResponse(JSON.stringify({ error: "Unauthorized" }), {
      status: StatusCodes.UNAUTHORIZED,
    });
  }

  const { id } = await params;

  try {
    const employee = await prisma.employee.findFirstOrThrow({ where: { id } });
    return new NextResponse(JSON.stringify(employee), {
      status: StatusCodes.OK,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    if (
      error instanceof PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return new NextResponse(JSON.stringify({ error: "Employee not found" }), {
        status: StatusCodes.NOT_FOUND,
      });
    }
    console.error(error);
  }

  return new NextResponse(JSON.stringify({ error: "Internal server error" }), {
    status: StatusCodes.INTERNAL_SERVER_ERROR,
  });
}
