const chai = require("chai");
const chaiHttp = require("chai-http");
const app = require("./app");

chai.use(chaiHttp);
const expect = chai.expect;

describe("Courses API Routes", () => {
  // Test GET /api/courses
  describe("GET /api/courses", () => {
    it("should return all courses with a 200 status", async () => {
      const response = await chai.request(app).get("/api/courses");
      expect(response).to.have.status(200);
      expect(response.body).to.be.an("array");
      expect(response.body.length).to.be.at.least(2);
    });
  });

  // Test POST /api/courses
  describe("POST /api/courses", () => {
    it("should create a new course and return a 201 status", async () => {
      const newCourse = { name: "Java" };
      const response = await chai
        .request(app)
        .post("/api/courses")
        .send(newCourse);

      expect(response).to.have.status(201);
      expect(response.body).to.be.an("object");
      expect(response.body).to.have.property("id");
      expect(response.body).to.have.property("name").that.equals("Java");
    });

    it("should return a 400 status if the course name is missing", async () => {
      const invalidCourse = {};

      const response = await chai
        .request(app)
        .post("/api/courses")
        .send(invalidCourse);

      expect(response).to.have.status(400);
      expect(response.body)
        .to.have.property("error")
        .that.equals("Course name is required");
    });
  });
});
