/**
 * OpenAPI 3.0.3 specification for the FitFuel REST API.
 * Served interactively via Swagger UI at /docs and /api/docs,
 * and as raw JSON at /openapi.json and /api/openapi.json.
 */
export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "FitFuel API",
    version: "1.0.0",
    description:
      "AI-powered nutrition planning, meal recommendations, 7-day meal plans, progress tracking, and Swiggy/Zomato order handoff REST API.",
  },
  servers: [
    { url: "/", description: "Current server" },
    { url: "https://fitfuel-final.onrender.com", description: "Production (Render)" },
    { url: "http://localhost:4000", description: "Local development" },
  ],
  tags: [
    { name: "Health", description: "Service liveness check" },
    { name: "Auth", description: "Registration, login, profile & account management" },
    { name: "Health Profile", description: "Fitness assessment & BMI/BMR/TDEE/macro targets" },
    { name: "Meals", description: "Curated Swiggy/Zomato meal catalog" },
    { name: "Recommendations", description: "Personalized scored meal recommendations" },
    { name: "Meal Plans", description: "7-day meal plan generation and retrieval" },
    { name: "Orders", description: "Swiggy/Zomato deep-link order intent logging" },
    { name: "Progress", description: "Weight & nutrition logs, weekly summary & weight history" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Paste the JWT token returned by /api/auth/login or /api/auth/register",
      },
    },
    schemas: {
      ErrorResponse: {
        type: "object",
        properties: {
          error: {
            oneOf: [{ type: "string" }, { type: "object" }],
            example: "Not found",
          },
        },
      },
      UserSummary: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Jane Doe" },
          email: { type: "string", format: "email", example: "jane@example.com" },
        },
      },
      UserFull: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Jane Doe" },
          email: { type: "string", format: "email", example: "jane@example.com" },
          age: { type: "integer", nullable: true, example: 28 },
          gender: { type: "string", enum: ["MALE", "FEMALE", "OTHER"], nullable: true },
          heightCm: { type: "number", nullable: true, example: 165 },
          weightKg: { type: "number", nullable: true, example: 60 },
        },
      },
      AuthResponse: {
        type: "object",
        properties: {
          token: { type: "string" },
          user: { $ref: "#/components/schemas/UserSummary" },
        },
      },
      HealthProfileInput: {
        type: "object",
        required: [
          "currentWeightKg",
          "targetWeightKg",
          "activityLevel",
          "fitnessGoal",
          "dietaryPreference",
          "dailyBudget",
        ],
        properties: {
          currentWeightKg: { type: "number", example: 68 },
          targetWeightKg: { type: "number", example: 62 },
          activityLevel: {
            type: "string",
            enum: ["SEDENTARY", "LIGHT", "MODERATE", "ACTIVE", "VERY_ACTIVE"],
            example: "MODERATE",
          },
          fitnessGoal: {
            type: "string",
            enum: ["WEIGHT_LOSS", "WEIGHT_GAIN", "MUSCLE_GAIN", "MAINTENANCE"],
            example: "WEIGHT_LOSS",
          },
          dietaryPreference: {
            type: "string",
            enum: ["VEGETARIAN", "NON_VEGETARIAN", "VEGAN"],
            example: "VEGETARIAN",
          },
          allergies: {
            type: "array",
            items: { type: "string" },
            default: [],
            example: ["peanuts"],
          },
          dailyBudget: { type: "number", example: 500 },
        },
      },
      Meal: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string", example: "Paneer Tikka Bowl" },
          restaurant: { type: "string", example: "Fit Kitchen" },
          platform: { type: "string", enum: ["SWIGGY", "ZOMATO"] },
          cuisine: { type: "string", example: "Indian" },
          mealType: { type: "string", enum: ["BREAKFAST", "LUNCH", "DINNER", "SNACK"] },
          calories: { type: "number", example: 480 },
          proteinG: { type: "number", example: 32 },
          carbsG: { type: "number", example: 40 },
          fatG: { type: "number", example: 18 },
          price: { type: "number", example: 249 },
          healthScore: { type: "number", example: 88 },
          isVegetarian: { type: "boolean" },
          isVegan: { type: "boolean" },
          allergens: { type: "array", items: { type: "string" } },
          imageUrl: { type: "string", nullable: true },
          deepLinkQuery: { type: "string" },
        },
      },
      ProgressLogInput: {
        type: "object",
        properties: {
          weightKg: { type: "number", example: 67.5 },
          caloriesConsumed: { type: "number", example: 1850 },
          proteinConsumedG: { type: "number", example: 120 },
          carbsConsumedG: { type: "number", example: 190 },
          fatConsumedG: { type: "number", example: 55 },
          notes: { type: "string", example: "Felt energetic after lunch" },
        },
      },
    },
  },
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Health check",
        description: "Returns service status and current server timestamp.",
        responses: {
          "200": {
            description: "Service is healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                    service: { type: "string", example: "fitfuel-backend" },
                    timestamp: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", minLength: 2, example: "Jane Doe" },
                  email: { type: "string", format: "email", example: "jane@example.com" },
                  password: { type: "string", minLength: 6, example: "secret123" },
                  age: { type: "integer", minimum: 1, example: 28 },
                  gender: { type: "string", enum: ["MALE", "FEMALE", "OTHER"] },
                  heightCm: { type: "number", example: 165 },
                  weightKg: { type: "number", example: 60 },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "User created",
            content: { "application/json": { schema: { $ref: "#/components/schemas/AuthResponse" } } },
          },
          "400": { description: "Validation failed" },
          "409": { description: "Email already registered" },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Log in and receive a JWT token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", format: "email", example: "jane@example.com" },
                  password: { type: "string", example: "secret123" },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Authenticated",
            content: { "application/json": { schema: { $ref: "#/components/schemas/AuthResponse" } } },
          },
          "400": { description: "Validation failed" },
          "401": { description: "Invalid credentials" },
        },
      },
    },
    "/api/auth/me": {
      get: {
        tags: ["Auth"],
        summary: "Get current authenticated user",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": {
            description: "Current user details",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { user: { $ref: "#/components/schemas/UserFull" } },
                },
              },
            },
          },
          "401": { description: "Missing or invalid JWT" },
          "404": { description: "User not found" },
        },
      },
    },
    "/api/auth/profile": {
      patch: {
        tags: ["Auth"],
        summary: "Update display name",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", minLength: 2, example: "Jane Smith" },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Profile updated" },
          "400": { description: "Validation failed" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/auth/password": {
      patch: {
        tags: ["Auth"],
        summary: "Change password",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["currentPassword", "newPassword"],
                properties: {
                  currentPassword: { type: "string" },
                  newPassword: { type: "string", minLength: 8 },
                },
              },
            },
          },
        },
        responses: {
          "200": { description: "Password updated" },
          "400": { description: "Validation failed" },
          "401": { description: "Unauthorized or current password incorrect" },
        },
      },
    },
    "/api/auth/account": {
      delete: {
        tags: ["Auth"],
        summary: "Delete current user account",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Account deleted" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/health-profile": {
      post: {
        tags: ["Health Profile"],
        summary: "Submit or update health assessment",
        description: "Calculates BMI, BMR, TDEE, and daily macro targets using Mifflin-St Jeor.",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/HealthProfileInput" },
            },
          },
        },
        responses: {
          "201": { description: "Health profile saved and nutrition targets computed" },
          "400": { description: "Validation failed or missing age/gender/height on user" },
          "401": { description: "Unauthorized" },
        },
      },
      get: {
        tags: ["Health Profile"],
        summary: "Get current user's health profile",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Health profile" },
          "401": { description: "Unauthorized" },
          "404": { description: "No health profile found" },
        },
      },
    },
    "/api/meals": {
      get: {
        tags: ["Meals"],
        summary: "List meals with optional filters",
        parameters: [
          {
            name: "mealType",
            in: "query",
            schema: { type: "string", enum: ["BREAKFAST", "LUNCH", "DINNER", "SNACK"] },
          },
          { name: "cuisine", in: "query", schema: { type: "string" } },
          { name: "platform", in: "query", schema: { type: "string", enum: ["SWIGGY", "ZOMATO"] } },
        ],
        responses: {
          "200": {
            description: "List of meals ordered by healthScore descending",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    meals: { type: "array", items: { $ref: "#/components/schemas/Meal" } },
                  },
                },
              },
            },
          },
          "400": { description: "Invalid query parameters" },
        },
      },
    },
    "/api/meals/{id}": {
      get: {
        tags: ["Meals"],
        summary: "Get a meal by ID",
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } },
        ],
        responses: {
          "200": {
            description: "Meal found",
            content: {
              "application/json": {
                schema: { type: "object", properties: { meal: { $ref: "#/components/schemas/Meal" } } },
              },
            },
          },
          "404": { description: "Meal not found" },
        },
      },
    },
    "/api/recommendations": {
      get: {
        tags: ["Recommendations"],
        summary: "Get personalized ranked meal recommendations",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "mealType",
            in: "query",
            schema: {
              type: "string",
              enum: ["BREAKFAST", "LUNCH", "DINNER", "SNACK"],
              default: "LUNCH",
            },
          },
        ],
        responses: {
          "200": { description: "Top 20 ranked meal recommendations with score breakdown" },
          "400": { description: "Invalid mealType or health assessment not completed" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/meal-plans/generate": {
      post: {
        tags: ["Meal Plans"],
        summary: "Generate a 7-day meal plan",
        security: [{ bearerAuth: [] }],
        responses: {
          "201": { description: "7-day meal plan generated (28 meal slots)" },
          "400": { description: "Health assessment not completed" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/meal-plans/current": {
      get: {
        tags: ["Meal Plans"],
        summary: "Get the user's most recent 7-day meal plan",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Current meal plan with populated meals" },
          "401": { description: "Unauthorized" },
          "404": { description: "No meal plan found" },
        },
      },
    },
    "/api/orders": {
      post: {
        tags: ["Orders"],
        summary: "Log order intent and get Swiggy/Zomato deep link",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["mealId", "platform"],
                properties: {
                  mealId: { type: "string", format: "uuid" },
                  platform: { type: "string", enum: ["SWIGGY", "ZOMATO"] },
                },
              },
            },
          },
        },
        responses: {
          "201": { description: "Order intent recorded and deepLink returned" },
          "400": { description: "Validation failed" },
          "401": { description: "Unauthorized" },
          "404": { description: "Meal not found" },
        },
      },
      get: {
        tags: ["Orders"],
        summary: "List user's order history",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "User orders with meal details" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/progress": {
      post: {
        tags: ["Progress"],
        summary: "Log daily weight or macro intake",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProgressLogInput" },
            },
          },
        },
        responses: {
          "201": { description: "Progress log created" },
          "400": { description: "Validation failed" },
          "401": { description: "Unauthorized" },
        },
      },
      get: {
        tags: ["Progress"],
        summary: "List recent progress logs",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Up to 100 recent progress logs" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/progress/summary": {
      get: {
        tags: ["Progress"],
        summary: "Get 7-day nutrition summary and goal achievement percentage",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Weekly logs, weeklyAverageCalories, and goalAchievementPct" },
          "401": { description: "Unauthorized" },
        },
      },
    },
    "/api/progress/weight-history": {
      get: {
        tags: ["Progress"],
        summary: "Get 90-day weight history for charting",
        security: [{ bearerAuth: [] }],
        responses: {
          "200": { description: "Array of { date, weightKg } entries" },
          "401": { description: "Unauthorized" },
        },
      },
    },
  },
};
