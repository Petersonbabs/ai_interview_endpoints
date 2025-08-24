import fs from 'fs/promises';
// import pdfParse from 'pdf-parse/lib/pdf-parse.js';
import { db } from '../config/firebaseAdmin.js';
import { NextFunction, Response } from 'express';


// export const onboardNewUser = async (req:any, res:Response, next:NextFunction) => {
//   const { userid } = req.params;

//   if (!req.file) {
//     return res.status(400).json({ error: 'No file uploaded' });
//   }

//   if (req.file.mimetype !== 'application/pdf') {
//     return res.status(400).json({ error: 'Only PDF files are allowed' });
//   }

//   try {
//     const buffer = await fs.readFile(req.file.path);
//     // const data = await pdfParse(buffer);
//     await fs.unlink(req.file.path);
//     await db.collection("users").doc(userid).update({
//       resume: true,
//     });

//     await db.collection("resumes").doc(userid).set({
//       resume: data.text,
//       createdAt: new Date().toISOString(),
//     });

//     res.status(201).json({ resume: data.text, success: true });
//   } catch (error) {
//     next(error);
//   }
// };


// export const uploadResume = async (req:any, res:Response, next:NextFunction) => {
//     try {
//         if (!req.file) {
//             return res.status(400).json({ error: 'No file uploaded' });
//         }

//         const buffer = await fs.readFile(req.file.path);
//         const data = await pdfParse(buffer);
//         await fs.unlink(req.file.path);
//         await db.collection("users").doc(req.body.userid).update({ resume: true})
//         // await db.collection("resumes").doc(req.body.userid).set({resume: data.text, createdAt: new Date().toISOString()})

//         res.status(201).json({ resume: data.text, success: true });
//     } catch (error) {
//         console.log(error)
//         next(error)
//     }
// }

export const getUserResume = async (req: any, res: Response, next: NextFunction) => {
  const { userid } = req.params
  try {
    const userResume = await db.collection("resumes").doc(userid).get()
    if (!userResume.exists) {
      return res.status(404).json({ success: false, message: "No resume found" })
    }
    res.status(200).json({
      success: true,
      resume: userResume.data
    })
  } catch (error) {
    console.log(error)
    next(error)
  }
}