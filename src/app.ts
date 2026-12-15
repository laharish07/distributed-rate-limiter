
import express from "express";
import { requestSchema } from "./schemas/request.schema.js";

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get("/", (req, res) => {
    res.send("Distributed Rate Limiter is running!");
});

app.post("/test", (req, res) => {
    const result = requestSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({
            error: result.error.issues
        });
        return;
    }

    res.json({
        message: "Valid request",
        data: result.data
    });
});

export default app;
