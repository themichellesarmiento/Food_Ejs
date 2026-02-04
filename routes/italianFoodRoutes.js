import express from 'express';
import path from 'path';
import { italianFood } from '../data/food.js';

const router = express.Router();

const __dirname = path.resolve();

const links = [
        {
          url: '/',
          label: 'home'
        },
        {
          url: '/italian/porchetta',
          label: 'porchetta'
        },
         {
          url: '/italian/braciole',
          label: 'braciole'
        },
        {
          url: '/italian/ricotta',
          label: 'ricotta'
        },
      ]

router.get('/', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodPages'),
    {
      header_title: 'Welcome to italian cuisines!',
      pageType :'italian',
      links,
      food : italianFood,
      currentPath: req.originalUrl
    })
})


router.get('/porchetta', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodDetails'), 
  {
    header_title: 'Porchetta',
    src: '/images/porchetta.webp',
    info: 'For this savory Italian showstopper, tender pork shoulder is rolled around a filling of kale, fennel, garlic, and lemons. A fatty exterior crisps up beautifully in the oven.',
    className:'image_container',
    section_class:'section',
    links,
    currentPath: req.originalUrl
  })
})


router.get('/braciole', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodDetails'), 
  {
    header_title: 'Braciole',
    src: '/images/braciole.webp',
    info: "Braciole is an Italian-style roulade, a rolled and stuffed meat that's a staple at Italian family gatherings. For this cozy version, fill rolled flank steaks with prosciutto, panko, pine nuts, and a blend of Parmesan and pecorino cheeses, then bake in a garlicky tomato sauce",
    className:'image_container',
    section_class:'section',
    links,
    currentPath: req.originalUrl
  })

})

router.get('/ricotta', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodDetails'), 
  {
    header_title: 'Ricotta',
    src: '/images/ricotta.webp',
    info: `These savory, cheesy, herb-flecked Italian dumplings are a terrific use for homemade ricotta. Mix the dough, pipe it into logs, and use scissors to snip into individual dumplings a day in advance, so they have time to firm up and develop a thin skin in the fridge before you boil and serve them.`,
    className:'image_container',
     section_class:'section',
     links,
     currentPath: req.originalUrl
  })
})

export default router;