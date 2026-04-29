import express from 'express'
import { dbConnection } from './dbConnection/dbConnection.js'
import {fileRouter} from'./router/fileRoutes.js';
import path from 'path'
const app = express()
const port = 3000

app.use(express.json())

dbConnection()


app.use('/uploads', express.static('uploads'));

app.use('/api', fileRouter);

app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))