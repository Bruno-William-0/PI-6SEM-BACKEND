import express from 'express'
import dotenv from 'dotenv'
import dataBase from './database/ormconfig'
import { PingController } from './controllers/ping/ping.controller'
import cors from "cors";
import routes from './routes'

dotenv.config()
const app = express()
app.use(
  cors({
    origin: "*",
    methods: "*",
    allowedHeaders: "*",
  })
);
const port = process.env.PORT || 3001

app.use(express.json()) // habilita o express para receber dados no formato json
app.use(routes) // habilita as rotas

app.listen(port, () => {
  console.log(`Servidor executando na porta ${port}`)
  console.log(`Banco de dados`, dataBase.isInitialized ? 'inicializado' : 'não inicializado')
})

const service = new PingController(["8.8.8.8", "1.1.1.1"]);

service.run().then((results) => {
  console.log(results);
});
