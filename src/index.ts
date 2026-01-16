// main entry point

import "dotenv/config";
import { startServer } from "./server";

const PORT = process.env.PORT || 4000;

async function bootstrap() {
  const server = await startServer();

  server.listen(PORT, () => {
    console.log(`🚀 Hatch API running on port ${PORT}`);
  });
}

bootstrap();
