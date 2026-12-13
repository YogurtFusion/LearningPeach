import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // assigment don't use user's file name add sufiix etc to stop it for overwritting itself
  },
});

export const upload = multer({ 
    storage, 
});
