// وظيفة لبناء الرابط الكامل للملف
// export function formatFileResponse(file, host) {
//     // تحويل الباك سلاش لـ فورورد سلاش عشان يشتغل على كل الأنظمة
//     const safePath = file.path.replace(/\\/g, "/");
//     return {
//         _id: file._id,
//         originalName: file.originalname || file.originalName,
//         filename: file.filename,
//         mimeType: file.mimetype || file.mimeType,
//         size: file.size,
//         url: `${host}/${safePath}`
//     };
// }