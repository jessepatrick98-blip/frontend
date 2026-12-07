
const API_URL = process.env.BACKEND_API_URL;
const API_KEY = process.env.BACKEND_API_KEY;

// FETCH PRODUCTS
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    const url = new URL("/api/products", API_URL);

    if (search) {
      url.searchParams.set("search", search);
    }

    const response = await fetch(url, {
      headers: {
        "x-api-key": API_KEY,
      },
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, { status: response.status });
  } catch (error) {
    return Response.json(
      { success: false, message: "Could not fetch products" },
      { status: 500 }
    );
  }
}

// CREATE PRODUCT
export async function POST(request) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_URL}/api/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return Response.json(data, { status: response.status });
  } catch (error) {
    return Response.json(
      { success: false, message: "Could not create product" },
      { status: 500 }
    );
  }
}
