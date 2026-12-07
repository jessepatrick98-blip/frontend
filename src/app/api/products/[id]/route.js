
const API_URL = process.env.BACKEND_API_URL;
const API_KEY = process.env.BACKEND_API_KEY;

async function forwardRequest(id, method, body = undefined) {
  const response = await fetch(
    `${API_URL}/api/products/${encodeURIComponent(id)}`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      ...(body !== undefined && {
        body: JSON.stringify(body),
      }),
      cache: "no-store",
    }
  );

  const data = await response.json();

  return Response.json(data, { status: response.status });
}

// GET SINGLE PRODUCT
export async function GET(request, context) {
  try {
    const { id } = await context.params;
    return await forwardRequest(id, "GET");
  } catch (error) {
    return Response.json(
      { success: false, message: "Could not fetch product" },
      { status: 500 }
    );
  }
}

// UPDATE PRODUCT
export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    return await forwardRequest(id, "PUT", body);
  } catch (error) {
    return Response.json(
      { success: false, message: "Could not update product" },
      { status: 500 }
    );
  }
}

// DELETE PRODUCT
export async function DELETE(request, context) {
  try {
    const { id } = await context.params;
    return await forwardRequest(id, "DELETE");
  } catch (error) {
    return Response.json(
      { success: false, message: "Could not delete product" },
      { status: 500 }
    );
  }
}
