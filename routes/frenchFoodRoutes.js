import express from 'express';
import path from 'path';
import { frenchFood } from '../data/food.js';

const router = express.Router();

const __dirname = path.resolve();

const links = [
  {
    url: '/',
    label: 'home'
  },
  {
    url: '/french/camembert',
    label: 'camembert'
  },
  {
    url: '/french/cassoulet',
    label: 'cassoulet'
  },
  {
    url: '/french/escargots',
    label: 'escargots'
  },
]

router.get('/', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodPages'),
    {
      header_title: 'Welcome to french cuisines!',
      pageType: 'french',
      links,
      food: frenchFood,
      currentPath: req.originalUrl
    })
})

router.get('/camembert', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodDetails'),
    {
      header_title: 'Camembert',
      src: '/images/camembert.jpg',
      info: `Softy white rounds of Camembert, wrapped in paper and sold in poplar wooden boxes are made from raw cow's milk in Normandy; they are slightly stronger than their close cousin, Brie. Gooey-baked Camembert is a popular starter.`,
      className: 'image_container',
      section_class: 'section',
      links,
      currentPath: req.originalUrl
    })
})

router.get('/cassoulet', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodDetails'),
    {
      header_title: 'Cassoulet',
      src: '/images/cassoulet.jpg',
      info: `This iconic country dish from Languedoc is a rich melt-in-your-mouth casserole of white beans (ideally the big white ones, from Tarbes) with baked with garlic, pork, Toulouse sausage, duck or goose confits and pork rinds, served bubbling hot.`,
      className: 'image_container',
      section_class: 'section',
      links,
      currentPath: req.originalUrl
    })
})

router.get('/escargots', (req, res) => {
  res.render(path.join(__dirname, 'views/pages/foodDetails'),
    {
      header_title: 'Escargots',
      src: '/images/escargots.jpg',
      info: `The French have eaten snails since prehistoric time, but the classic Burgundian recipe, stuffed with butter, garlic and parsley was invented in 1814 by the famous chef Marie-Antoine Careme to serve to the visiting Tzar Alexander I. You can even try snail eggs, caviar d'escargot.`,
      className: 'image_container',
      section_class: 'section',
      links,
      currentPath: req.originalUrl
    })
})

export default router;