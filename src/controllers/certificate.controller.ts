import { Request, Response, NextFunction } from "express";
import {
  uploadCertificateService,
  verifyCertificateService,
} from "../services/certificate.service";

export async function uploadCertificate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await uploadCertificateService(
      {
        nama: req.body.nama,
        nim: req.body.nim,
        nomor_ijazah: req.body.nomor_ijazah,
      },
      req.file
    );

    res.status(201).json({
      success: true,
      message: "Certificate uploaded successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

export async function verifyCertificate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const nomorIjazah = req.params.nomorIjazah;

if (typeof nomorIjazah !== "string") {
  throw new Error("Invalid nomor ijazah");
}

const result = await verifyCertificateService(nomorIjazah);
    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
}