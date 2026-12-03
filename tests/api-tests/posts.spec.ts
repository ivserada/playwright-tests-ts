import { test, expect } from "@playwright/test";

const BASE_URL = "https://jsonplaceholder.typicode.com";

test.describe("JSONPlaceholder posts API", () => {
  test("GET /posts returns a list of posts with expected fields", async ({
    request,
  }) => {
    const response = await request.get(`${BASE_URL}/posts`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");

    const posts = await response.json();
    expect(Array.isArray(posts)).toBe(true);
    expect(posts).toHaveLength(100);

    for (const post of posts) {
      expect(post).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          userId: expect.any(Number),
          title: expect.any(String),
          body: expect.any(String),
        })
      );
      expect(post.title.length).toBeGreaterThan(0);
      expect(post.body.length).toBeGreaterThan(0);
    }
  });

  test("GET /posts/1 returns a single post with expected fields", async ({
    request,
  }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");

    const post = await response.json();
    expect(post).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      })
    );
    expect(post.id).toBe(1);
    expect(post.title.length).toBeGreaterThan(0);
    expect(post.body.length).toBeGreaterThan(0);
  });

  test("POST /posts creates a new post and echoes the fields", async ({
    request,
  }) => {
    const payload = {
      title: "Test post from ДЗ22",
      body: "Body of the test post",
      userId: 1,
    };

    const response = await request.post(`${BASE_URL}/posts`, { data: payload });
    expect(response.status()).toBe(201);
    expect(response.headers()["content-type"]).toContain("application/json");

    const post = await response.json();
    expect(post).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        userId: payload.userId,
        title: payload.title,
        body: payload.body,
      })
    );
  });
});
