import swaggerUi from "swagger-ui-express";

const openapi =
{
    openapi: "3.0.3",
    info:
    {
        title: "auth_service",
        version: "1.0.0"
    },
    paths:
    {
        "/auth/register":
        {
            post:
            {
                summary: "Register user",
                requestBody:
                {
                    required: true,
                    content:
                    {
                        "application/json":
                        {
                            schema:
                            {
                                type: "object",
                                required: ["email", "password"],
                                properties:
                                {
                                    email: { type: "string", format: "email" },
                                    password: { type: "string", minLength: 3 },
                                    role: { type: "string", example: "user" }
                                }
                            }
                        }
                    }
                },
                responses:
                {
                    "201": { description: "Created" },
                    "400": { description: "Invalid request" }
                }
            }
        },
        "/auth/login":
        {
            post:
            {
                summary: "Login",
                requestBody:
                {
                    required: true,
                    content:
                    {
                        "application/json":
                        {
                            schema:
                            {
                                type: "object",
                                required: ["email", "password"],
                                properties:
                                {
                                    email: { type: "string", format: "email" },
                                    password: { type: "string" }
                                }
                            }
                        }
                    }
                },
                responses:
                {
                    "200":
                    {
                        description: "OK",
                        content:
                        {
                            "application/json":
                            {
                                schema:
                                {
                                    type: "object",
                                    properties:
                                    {
                                        message: { type: "string" },
                                        data:
                                        {
                                            type: "object",
                                            properties:
                                            {
                                                accessToken: { type: "string" }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    "400": { description: "Invalid credentials" }
                }
            }
        }
    }
};

export function mountSwagger(app)
{
    app.use("/api", swaggerUi.serve, swaggerUi.setup(openapi));
}
