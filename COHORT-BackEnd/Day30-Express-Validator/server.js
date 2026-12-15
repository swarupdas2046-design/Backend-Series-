import "dotenv/config"
import app from "./src/app.js";
import ConnectDb from "./src/config/db.js";

const port = Number(process.env.PORT) || 5000

ConnectDb()

app.listen(port,()=>{
    console.log("Server running SuccessFully on Port",port);
})