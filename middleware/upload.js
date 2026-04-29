import multer, { diskStorage } from 'multer'
import { extname } from 'path'
import { v4 as uuidv4 } from 'uuid' 

export const uploadFiles = (mixFiles)=>{
    const storage = diskStorage({
        destination: function (req, file, cb) {
            if (file.fieldname === 'avatar') {
                cb(null, 'uploads/images/')
            } else if (file.fieldname === 'documents') {
                cb(null, 'uploads/documents/')
            } else {
                cb(null, 'uploads/')
            }
        },
        filename: function (req, file, cb) {
            cb(null, Date.now()+ "-" + uuidv4() + file.originalname)
        }
    })

    const fileFilter = (req, file, cb) => {
        const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
        const ext = extname(file.originalname).toLowerCase()
        const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.pdf']

        if (allowedMimes.includes(file.mimetype) && allowedExts.includes(ext)) {
            cb(null, true) 
        } else {
            cb(new Error('Invalid file type'), false)
        }
    }

    const upload = multer({
        storage,
        fileFilter,
        limits: { fileSize: 5 * 1024 * 1024 }
    })

    return upload.fields(mixFiles)
}

