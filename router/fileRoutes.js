import { Router } from 'express';
import {uploadFiles} from '../middleware/upload.js';
import { schemaFile }  from '../models/file.model.js';
// import { formatFileResponse } from '../utils/fileHelpers.js';



export const fileRouter = Router()


fileRouter.get("/files" , async(req,res)=>{
    let data = await schemaFile.find()
    res.status(200).json({message:"uploaded files" , data})
})


fileRouter.post('/upload/mixed', uploadFiles([
        { name: 'avatar', maxCount: 1 },
        { name: 'documents', maxCount: 3 }
    ]), async (req, res) => {

        console.log(req.files)

    req.body.imageURL = req.files.avatar[0].filename
    req.body.documents = req.files.documents.map(item=>item.filename)
    let data = await schemaFile.insertMany(req.body)
    res.status(200).json({ message: "files uploaded" , data})





    // try {
    //     if (!req.files || Object.keys(req.files).length === 0) {
    //         return res.status(400).json({ message: "No files uploaded!" });
    //     }

    //     const host = `${req.protocol}://${req.get('host')}`;
    //     const responseData = { avatar: [], documents: [] };

    //     // دالة مساعدة لتخزين الملف في الداتا بيز وتجهيز الرد
    //     const saveFiles = async (filesArray, targetArray) => {
    //         for (const file of filesArray) {
    //             const formatted = formatFileResponse(file, host);
    //             const newFile = await create(formatted);
    //             targetArray.push(newFile);
    //         }
    //     };

    //     if (req.files.avatar) await saveFiles(req.files.avatar, responseData.avatar);
    //     if (req.files.documents) await saveFiles(req.files.documents, responseData.documents);

    //     res.status(201).json(responseData);
    // } catch (error) {
    //     res.status(500).json({ error: error.message });
    // }
})




