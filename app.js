import express from 'express';
import path from 'path';
import frenchFoodRouter from './routes/frenchFoodRoutes.js';
import italianFoodRouter from './routes/italianFoodRoutes.js';
import foodRouter from './routes/foodRoutes.js'

const app = express();
const __dirname = path.resolve();

app.use(express.static('public'));

app.set('view engine',"ejs")

/*routes */
app.use('/',foodRouter)
app.use('/french', frenchFoodRouter);
app.use('/italian', italianFoodRouter)

/*404 fallback */
app.use((req, res) => {
  res.status(404).send(`
    <h2>Page Not Found!</h2>
    <p>The page ${req.originalUrl} does not exist 😢 </p>
    <a href="/">Back to Homepage</a>
  `)
})


export default app;