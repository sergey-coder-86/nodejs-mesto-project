import express, { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import routes from './routes/users';
import asd from './routes/cards'
/* import path from 'path'; */

const { PORT = 3000 } = process.env;
const app = express();

mongoose.connect('mongodb://localhost:27017/mestodb')

const logger = (req: Request, res: Response, next: NextFunction) => {
    console.log('Запрос залогирован');
    next();
}

app.use((req: Request, res: Response, next: NextFunction) => {
    (req as any).user = {
      _id: '685a898d141cefe4506426a0'
    };

    next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);
app.use('/users', routes);
app.use('/cards', asd);
/* app.use(express.static(path.join(__dirname, 'public'))) */

app.listen(+PORT, () => {
    console.log(`App listening on port ${PORT}`);
});

