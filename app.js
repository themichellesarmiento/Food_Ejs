import express from 'express';
import path from 'path';
import frenchFoodRouter from './routes/frenchFoodRoutes.js';
import italianFoodRouter from './routes/italianFoodRoutes.js';
import foodRouter from './routes/foodRoutes.js'

const app = express();
const __dirname = path.resolve();

app.use(express.static('public'));

app.set('view engine',"ejs")

app.use((req, res, next) => {
  res.locals.currentPath = req.path
  // console.log(res.locals);
  // console.log(req);
  console.log(req.path);
  next()
})

/*routes */
app.use('/',foodRouter)
app.use('/french', frenchFoodRouter);
app.use('/italian', italianFoodRouter)

/*404 fallback */
app.use((req, res) => {
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  res.status(404).json({ message: "Not found" });
});

export default app;