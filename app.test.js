const request = require("supertest");
const app = require("./app");

test("GET api/users", async () => {
  const response = await request(app).get("/api/users");
  expect(response.status).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
  expect(response.body[0].name).toBe("Ram");
});

test("POST /api/users", async () => {
  const validUser = { name: "Gagan", email: "gagan@gmail.com" };
  const response = await request(app).post("/api/users").send(validUser);
  expect(response.statusCode).toBe(201);
  expect(response.body).toHaveProperty("id");
  expect(response.body.name).toBe("Gagan");
});

test("POST /api/users", async () => {
  const invalidUser = { name: "Badal" }; // Missing email
  const response = await request(app).post("/api/users").send(invalidUser);
  expect(response.statusCode).toBe(400);
  expect(response.body.error).toBe("Name and email are strictly required");
});
