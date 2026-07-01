export async function Log(stack, level, packageName, message) {
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzExY3MwMjAwMTJAbWFsbGFyZWRkeXVuaXZlcnNpdHkuYWMuaW4iLCJleHAiOjE3ODI4ODgyMTUsImlhdCI6MTc4Mjg4NzMxNSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjA5MDkxZTM2LWJkNTItNDJmOC1iZDM1LWNiY2QyZmE4MDQ0OCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFkYXZhbGx5IGxva2VzaCByZWRkeSIsInN1YiI6IjE0OGU5NWZkLWRhZjUtNDQ1YS1hMGY2LTcwYzU5Y2JkY2MwNSJ9LCJlbWFpbCI6IjIzMTFjczAyMDAxMkBtYWxsYXJlZGR5dW5pdmVyc2l0eS5hYy5pbiIsIm5hbWUiOiJhZGF2YWxseSBsb2tlc2ggcmVkZHkiLCJyb2xsTm8iOiIyMzExY3MwMjAwMTIiLCJhY2Nlc3NDb2RlIjoieHBRZGRkIiwiY2xpZW50SUQiOiIxNDhlOTVmZC1kYWY1LTQ0NWEtYTBmNi03MGM1OWNiZGNjMDUiLCJjbGllbnRTZWNyZXQiOiJNWWZQTVRVRXBYUU5wckJrIn0.8jSbalEORyYfTeGrF8TD5UWutJ6Fgn9yCpfiqO5iBEc";

  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          stack,
          level,
          package: packageName,
          message,
        }),
      }
    );

    return await response.json();
  } catch (error) {
    console.error("Logging failed:", error);
  }
}