const multer =require("multer")
const firebaseStoreage = require("multer-firebase-storage");
const firebase = require("./firebase.config")
const serviceAccount = require("../drive-56666-firebase-adminsdk-fbsvc-f247333650.json")

const storage = firebaseStoreage({
    credentials:firebase.credential.cert(serviceAccount),
    bucketName : "drive-56666.firebasestorage.app",
    unique:true
})


const upload = multer({
    storage:storage,
    
}) 

module.exports=upload