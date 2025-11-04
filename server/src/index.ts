import 'dotenv/config'
import express from 'express'
import router from './modules/routes/todo.routes.js';
import cors from 'cors'
const app = express()
const port = 3000

app.use(express.json());
app.get('/', (req, res) => {
  res.send('hellow')
})
app.use(cors({
  credentials: true,
  origin: '*'
}));
app.use('/', router)
console.log('server start!')

app.listen(port, () => {
  console.log(`server start port: ${port}`)
})
