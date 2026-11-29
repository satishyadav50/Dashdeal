const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })
function generateUploader(folder){
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, `public/upload/${folder}`)
  },
  filename: function (req, file, cb) {
     cb(null, Date.now()+ "_"+ file.originalname) //  file ke aage time aad karega
    
  }
})
return multer({storage:storage})
}
module.exports={
maincategoryUploader:generateUploader('maincategory'),
subcategoryUploader:generateUploader('subcategory'),
brandUploader:generateUploader('brand'),
productUploader:generateUploader('product'),

}