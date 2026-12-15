
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./app.js";

describe("GET /", () => {
    it("should return server status", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);
        expect(response.text).toBe(
            "Distributed Rate Limiter is running!"
        );
    });
});


describe("POST /test", () => {
    it("should accept a valid request", async () => {
        const response = await request(app)
            .post("/test")
            .send({
                resource: "api",
                subject: "user123"
            });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Valid request");
    });

    it("should reject a request with missing resource", async () => {
        const response = await request(app)
            .post("/test")
            .send({
                subject: "user123"
            });

        expect(response.status).toBe(400);
    });

    it("should reject an empty subject", async () => {
        const response = await request(app)
            .post("/test")
            .send({
                resource: "api",
                subject: ""
            });

        expect(response.status).toBe(400);
    });
});
