const enquiryModel = require("../../Models/enquiry.model");

let equiryInsert=(req,res)=>{
    let{name,email,phone,message}=req.body;
    let enquiry = new enquiryModel({
        name,
        email,
        phone,
        message,
    });
    enquiry.save()   //save to database
    .then((data)=>{
        res.status(200).json({message:"Enquiry submitted successfully",data:data});
    })
    .catch((err)=>{
        res.status(500).json({message:"Error submitting enquiry",error:err});
    });
}

let showEnquiries=async (req,res)=>{  
    try {
        let enquiries = await enquiryModel.find();   //fetch all enquiries from database
        res.status(200).json({message:"Enquiries fetched successfully",data:enquiries});
    } catch (error) {
        res.status(500).json({message:"Error fetching enquiries",error:error});
    }
}

let deleteEnquiry=async (req,res)=>{
    let enquiryId = req.params.id;     //get enquiry id from request params
    try {
        await enquiryModel.deleteOne({_id: enquiryId});   //delete enquiry by id
        res.status(200).json({message:"Enquiry deleted successfully"});
    } catch (error) {
        res.status(500).json({message:"Error deleting enquiry",error:error});
    }
}

let singleEnquiry=async (req,res)=>{
    let enquiryId = req.params.id;
    let enquiry = await enquiryModel.findOne({_id: enquiryId});
    res.status(200).json({message:"Enquiry fetched successfully",data:enquiry});
}

let updateEnquiry=async (req,res)=>{
    let enquiryId = req.params.id;
    let{name,email,phone,message}=req.body;
    try {
        await enquiryModel.updateOne(
            {_id: enquiryId},
            {
                name,
                email,
                phone,
                message
            }
        );
        res.status(200).json({message:"Enquiry updated successfully"});
    } catch (error) {
        res.status(500).json({message:"Error updating enquiry",error:error});
    }
}

module.exports={equiryInsert, showEnquiries, deleteEnquiry, singleEnquiry, updateEnquiry};