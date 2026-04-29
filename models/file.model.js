import { Schema, model } from 'mongoose'

const fileSchema = new Schema({
    title:{
        type:String
    },
    imageURL:{
        type:String
    },
    documents:[String],
},{
    versionKey:false,
    timeseries:{
        createdAt:true,
        updatedAt:false
    }
})


fileSchema.post("init" , (data)=>{
    data.imageURL=`http://localhost:3000/+${item.imageURL}`
    data.documents = data.documents.map(item => `http://localhost:3000/+${item}`)
})




export const schemaFile = model('file', fileSchema)