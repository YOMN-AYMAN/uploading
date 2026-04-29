import mongoose from "mongoose"

export const dbConnection = ()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/upload_files").then(()=>{
        console.log("mongoDB connected successfully")
    }).catch((error)=>{
        console.log("connecting failed there is an error " , error)
    })
}