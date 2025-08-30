import expres, {
   type Request,
   type Response,
} from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app =
   expres();
const port =
   process
      .env
      .PORT ||
   3000;

app.get(
   '/',
   (
      req: Request,
      res: Response
   ) => {
      res.send(
         'Hello World!'
      );
   }
);
app.get(
   '/api/hello',
   (
      req: Request,
      res: Response
   ) => {
      res.json(
         {
            message:
               'hello world',
         }
      );
   }
);

app.listen(
   port,
   () => {
      console.log(
         `Server is running on http://localhost:${port}`
      );
   }
);
