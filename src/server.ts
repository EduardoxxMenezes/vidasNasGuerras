import cookieParser from 'cookie-parser';
import { error } from "console";
import AppDataSource from "./database/dataSource";
import express, { Application, Request, Response } from "express";
import userRoutes from "./routes/userRoute";
import historyRoutes from "./routes/historyRoute";
import cors from "cors";
import path from "path";

import dotenv from "dotenv";

const App: Application = express();


App.use( 
  cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:5500', 'http://127.0.0.1:5501'],
    credentials: true
  })
);


App.use(cookieParser());
App.use(express.json({limit: '10mb'}));  
App.use(express.urlencoded({ limit: '10mb', extended: true })); 

App.use("/api", userRoutes);
App.use("/api", historyRoutes);


App.use(express.static('view'));


App.get('/teste-buscar', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});


AppDataSource.initialize()
  .then(() => {
    App.listen(3000, () => {
      console.log("Servidor rodando");
      console.log("Porta: localhost:3000");
    });
  })
  .catch((error) => {
    console.error("Erro ao inicializar o banco de dados:", error);
  });