import { app } from './app';

async function run() {
    // ADD On start function here
  app.listen(process.env.PORT || 8080, () =>
    console.log('Server running fine on port 8080.'),
  );
}

run().catch(console.error);