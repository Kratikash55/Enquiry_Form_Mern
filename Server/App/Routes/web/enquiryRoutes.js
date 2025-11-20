let express = require('express');
const { equiryInsert, showEnquiries, deleteEnquiry, singleEnquiry, updateEnquiry } = require('../../Controller/web/enquiryController');
let enquiryRouter = express.Router();    //create router instance

enquiryRouter.post('/enquiry',equiryInsert);
enquiryRouter.get('/getenquiry',showEnquiries);
enquiryRouter.delete('/delenquiry/:id',deleteEnquiry);
enquiryRouter.get('/singleenquiry/:id',singleEnquiry);
enquiryRouter.put('/updateenquiry/:id', updateEnquiry);




module.exports = enquiryRouter;