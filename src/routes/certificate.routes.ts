import { Router } from "express";
import {
  uploadCertificate,
  verifyCertificate,
} from "../controllers/certificate.controller";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.post("/upload", upload.single("pdf"), uploadCertificate);
router.get("/verify/:nomorIjazah", verifyCertificate);

export default router;