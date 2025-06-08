import fs from 'fs/promises';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';
import { db } from '../config/firebaseAdmin.js';


export const onboardNewUser = async (req, res, next) => {
  const { userid } = req.params;

  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  if (req.file.mimetype !== 'application/pdf') {
    return res.status(400).json({ error: 'Only PDF files are allowed' });
  }

  try {
    // Read PDF file into a buffer
    const buffer = await fs.readFile(req.file.path);

    // Parse PDF content
    const data = await pdfParse(buffer);

    // Delete file after reading
    await fs.unlink(req.file.path);

    // Mark user as having uploaded a resume
    await db.collection("users").doc(userid).update({
      resume: true,
    });

    // Save resume content
    await db.collection("resumes").doc(userid).set({
      resume: data.text,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ resume: data.text, success: true });
  } catch (error) {
    console.error('Error processing PDF:', error);
    next(error);
  }
};


export const uploadResume = async (req, res, next) => {
    console.log(req.body)
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const buffer = await fs.readFile(req.file.path);
        const data = await pdfParse(buffer);
        await fs.unlink(req.file.path);
        await db.collection("users").doc(req.body.userid).update({ resume: true})
        // await db.collection("resumes").doc(req.body.userid).set({resume: data.text, createdAt: new Date().toISOString()})

        res.status(201).json({ resume: data.text, success: true });
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const getUserResume = async (req, res, next)=>{
    const {userid} = req.params
    try {
        const userResume = await db.collection("resumes").doc(userid).get()
        if(!userResume.exists){
            return res.status(404).json({success: false, message: "No resume found"})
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