import { Express } from "express";
import { uploadToIPFS } from "./ipfs.service";
import { recordToLedger } from "./ledger.service";
import {
  insertCertificate,
  findCertificateByNomorIjazah,
} from "../repositories/certificate.repository";

interface UploadCertificatePayload {
  nama: string;
  nim: string;
  nomor_ijazah: string;
}

export async function uploadCertificateService(
  payload: UploadCertificatePayload,
  file?: Express.Multer.File
) {
  if (!file) {
    throw new Error("PDF file is required");
  }

  if (!payload.nama || !payload.nim || !payload.nomor_ijazah) {
    throw new Error("nama, nim, and nomor_ijazah are required");
  }

  const existingCertificate = await findCertificateByNomorIjazah(
    payload.nomor_ijazah
  );

  if (existingCertificate) {
    throw new Error("Nomor ijazah already exists");
  }


  const cid = await uploadToIPFS(file.buffer, file.originalname);

  const ledgerResult = await recordToLedger({
    nama: payload.nama,
    nim: payload.nim,
    nomor_ijazah: payload.nomor_ijazah,
    cid,
  });

  const savedCertificate = await insertCertificate({
    nama: payload.nama,
    nim: payload.nim,
    nomor_ijazah: payload.nomor_ijazah,
    cid,
    file_name: file.originalname,
    mime_type: file.mimetype,
    file_size: file.size,
    ledger_tx_id: ledgerResult.txId,
  });

  return savedCertificate;
}

export async function verifyCertificateService(nomorIjazah: string) {
  const certificate = await findCertificateByNomorIjazah(nomorIjazah);

  if (!certificate) {
    return {
      valid: false,
      message: "Certificate not found",
    };
  }

  return {
    valid: true,
    data: certificate,
  };
}