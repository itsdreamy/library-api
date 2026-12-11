import app from './app.js';
import { prisma } from './lib/prisma.js';

const port = process.env.PORT ?? 3000;
const server = app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    server.close();
});