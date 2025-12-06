const Firebase = require("firebase-admin");
const serviceAccount = require("../drive-56666-firebase-adminsdk-fbsvc-f247333650.json");

const firebase = Firebase.initializeApp({
    credential: Firebase.credential.cert(serviceAccount),
    storageBucket:"drive-56666.firebasestorage.app"
})


module.exports= Firebase;