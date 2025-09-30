import swaggerUi from "swagger-ui-express";

const openapi =
{
    openapi: "3.0.3",
    info: { title: "supply_service", version: "1.0.0" },
    components:
    {
        securitySchemes:
        {
            bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
        }
    },
    security: [{ bearerAuth: [] }],
    paths:
    {
        "/suppliers":
        {
            get:
            {
                summary: "List suppliers",
                security: [{ bearerAuth: [] }],
                responses: { "200": { description: "OK" } }
            },
            post:
            {
                summary: "Create supplier",
                security: [{ bearerAuth: [] }],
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
                                required: ["name"],
                                properties:
                                {
                                    name: { type: "string" },
                                    cnpj: { type: "string" }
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
        "/suppliers/{id}":
        {
            get:
            {
                summary: "Get supplier",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses:
                {
                    "200": { description: "OK" },
                    "404": { description: "Not found" }
                }
            },
            patch:
            {
                summary: "Update supplier",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                requestBody:
                {
                    content:
                    {
                        "application/json":
                        {
                            schema:
                            {
                                type: "object",
                                properties:
                                {
                                    name: { type: "string" },
                                    cnpj: { type: "string" }
                                }
                            }
                        }
                    }
                },
                responses:
                {
                    "200": { description: "OK" },
                    "404": { description: "Not found" }
                }
            },
            delete:
            {
                summary: "Delete supplier",
                security: [{ bearerAuth: [] }],
                parameters:
                [
                    { name: "id", in: "path", required: true, schema: { type: "integer" } },
                    { name: "force", in: "query", required: false, schema: { type: "boolean" }, description: "if true, remove deliveries before" }
                ],
                responses:
                {
                    "200": { description: "OK" },
                    "404": { description: "Not found" },
                    "409": { description: "Conflict" }
                }
            }
        },
        "/products":
        {
            get:
            {
                summary: "List products",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "idSupplier", in: "query", schema: { type: "integer" } }],
                responses: { "200": { description: "OK" } }
            },
            post:
            {
                summary: "Create product",
                security: [{ bearerAuth: [] }],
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
                                required: ["name"],
                                properties:
                                {
                                    name: { type: "string" },
                                    sku: { type: "string" },
                                    idSupplier: { type: "integer", nullable: true }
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
        "/products/{id}":
        {
            get:
            {
                summary: "Get product",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses:
                {
                    "200": { description: "OK" },
                    "404": { description: "Not found" }
                }
            },
            patch:
            {
                summary: "Update product",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                requestBody:
                {
                    content:
                    {
                        "application/json":
                        {
                            schema:
                            {
                                type: "object",
                                properties:
                                {
                                    name: { type: "string" },
                                    sku: { type: "string" },
                                    idSupplier: { type: "integer", nullable: true }
                                }
                            }
                        }
                    }
                },
                responses:
                {
                    "200": { description: "OK" },
                    "404": { description: "Not found" }
                }
            },
            delete:
            {
                summary: "Delete product",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses:
                {
                    "200": { description: "OK" },
                    "404": { description: "Not found" }
                }
            }
        },
        "/deliveries":
        {
            get:
            {
                summary: "List deliveries",
                security: [{ bearerAuth: [] }],
                parameters:
                [
                    { name: "idSupplier", in: "query", schema: { type: "integer" } },
                    { name: "idProduct", in: "query", schema: { type: "integer" } },
                    { name: "from", in: "query", schema: { type: "string", format: "date-time" } },
                    { name: "to", in: "query", schema: { type: "string", format: "date-time" } }
                ],
                responses: { "200": { description: "OK" } }
            },
            post:
            {
                summary: "Register delivery",
                security: [{ bearerAuth: [] }],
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
                                required: ["idSupplier", "idProduct", "quantity"],
                                properties:
                                {
                                    idSupplier: { type: "integer" },
                                    idProduct: { type: "integer" },
                                    quantity: { type: "integer", minimum: 1 },
                                    date: { type: "string", format: "date-time" }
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
        }
    }
};

export function mountSwagger(app)
{
    app.use("/api", swaggerUi.serve, swaggerUi.setup(openapi));
}
