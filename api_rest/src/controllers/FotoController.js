import multer from "multer";
import multerConfig from "../config/multerConfig.js";

const upload = multer(multerConfig).single("foto");

class FotoController {
  async store(req, res) {
    return upload(req, res, (error) => {
      if (error) {
        res.status(400).json({
          erros: [error.code],
        });
      }
      return res.status(200).json(req.file);
    });
  }
}

export default new FotoController();
