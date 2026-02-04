import express from 'express';
import path from 'path';

const router = express.Router();

const __dirname = path.resolve();

router.get('/', (req, res) => {
  //res.send(`Lets have some food!`)
  res.render(path.join(__dirname, '/views/pages/home'),
    { text: 'This page is all about food',
      header_title: "Let's talk about food",
      links :
      [
        {
          url: '/italian',
          label: 'italian'
        },
         {
          url: '/french',
          label: 'french'
        }
      ],
      active: 'true',
      currentPath: req.path
    }
  )
})

export default router;