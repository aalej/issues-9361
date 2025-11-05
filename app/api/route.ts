import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  let products = [{ id: 1, name: "Product A", category: "Electronics" }];
  if (category) {
    products = products.filter((p) => p.category === category);
  }

  let date = new Date();
  let userRequest = await fetch("https://randomuser.me/api/");
  let userJson = await userRequest.json();

  return NextResponse.json({
    products,
    timestamp: date.getTime(),
    randomUserData: userJson,
  });
}
