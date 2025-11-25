import express, {Application} from 'express';
import bodyParser from 'body-parser';
import userRouter from './routes/user.route'
const app : Application = express();
app.use(bodyParser.json());

app.use('/api/user', userRouter)

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
