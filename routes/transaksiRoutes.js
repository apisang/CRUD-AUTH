import { Router } from "express";
import {
  getAllTransaksi,
  getTransaksiById,
  createTransaksi,
  updateTransaksi,
  deleteTransaksi
} from "../controllers/transaksiController.js";
import authMiddleware from "../middleware/auth.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getAllTransaksi);
router.get("/:id", getTransaksiById);   
router.post("/", createTransaksi);
router.put("/:id", updateTransaksi);  
router.delete("/:id", deleteTransaksi); 

export default router;