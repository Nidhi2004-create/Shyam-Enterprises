import { app, ensureDatabaseReady } from "./app.js";

const port = Number(process.env.PORT || 5000);

async function bootstrap() {
  try {
    await ensureDatabaseReady();
    console.log("MongoDB connected");

    app.listen(port, () => {
      console.log(`Backend running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

bootstrap();
