let mongoose = require('mongoose');
let Schema = mongoose.Schema;                  //create schema instance
let enquirySchema = new Schema({               //define schema
    name: {
        type: String,       
        required: true
    },
    email: {
        type: String,   
        required: true,
        unique: true
    },
    phone : {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
});
module.exports = mongoose.model('Enquiry', enquirySchema);    //export model    //collection name 'enquiries'
