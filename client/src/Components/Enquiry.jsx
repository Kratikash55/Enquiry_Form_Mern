import React, { useEffect, useState } from 'react'
import {  TextInput } from "flowbite-react";
import Enquiry_List from './Enquiry_List';
import axios from 'axios';
import { toast } from 'react-toastify';

const Enquiry = () => {

  let [formData, setFormData] = useState({    //state for form data  //inserted data by user
    name: '',     
    email: '',
    phone: '',
    message: ''
  });

  let [data, setdata] = useState([]);  //state for storing fetched enquiries


  let SaveEnquiry = async(e) => {
     e.preventDefault();
     //update existing enquiry
    if(formData._id){
      await axios.put(`http://localhost:8000/api/updateenquiry/${formData._id}`, formData)  //send updated form data to server
      .then((res)=>{
        if(res.status === 200){    //success response
          toast.success("Enquiry Updated Successfully");
          FetchEnquiries();                   //fetch updated enquiries
          setFormData({              //reset form
            name: '',
            email: '',
            phone: '',
            message: '',
            _id: ''
          });
        }
      })
      .catch((err)=>{
        console.log("Internal Server Error",err);
      });

    }
     //insert new enquiry
    else{
        try {             
      let response = await axios.post('http://localhost:8000/api/enquiry', formData);   //send form data to server
      if(response.status === 200){          //success response
        toast.success("Enquiry Saved Successfully");
        FetchEnquiries();                   //fetch updated enquiries
        setFormData({              //reset form
          name: '',
          email: '',
          phone: '',
          message: '',
          _id: ''
        });
      }
    } catch (error) {
      console.log("Internal Server Error",error);
    }
    }
   
  }

  let FetchEnquiries = async() => {
   
     await axios.get('http://localhost:8000/api/getenquiry')  //fetch enquiries from server
     .then((res)=>{
     return res.data       //store fetched enquiries in state
     }).then((result)=>{
      setdata(result.data);
     });

  }
  useEffect(()=>{
    FetchEnquiries();   //fetch enquiries on component mount
  },[]);

return (
  <div className='bg-gray-200   min-h-screen p-10'>

    <h1 className='text-[40px] font-bold text-center font-serif py-6 '>User Enquiry</h1>

  <div className='grid grid-cols-[30%_auto] gap-10'>

  {/* Right Side */}

    <div className='bg-gray-400 p-4'>
    <h2 className='text-[25px] font-bold'>Enquiry Form</h2>

    <form action="" onSubmit={SaveEnquiry}>
      
      <div className='py-3'>
      <label htmlFor='name' className=' font-semibold text-[20px] d-flex '>Your Name</label>
      <input className='bg-gray-500 py-1 rounded-lg text-white px-0.5 flex w-full' type="text" name='name' value={formData.name} onChange={(e)=>{setFormData({...formData, name: e.target.value})}} placeholder='Enter Your Name....' required={true} />   
      </div>

      <div className='py-3'>
      <label htmlFor="email" className=' font-semibold text-[20px] d-flex'>Your Email</label>
      <input className='bg-gray-500 py-1 rounded-lg text-white px-0.5 flex w-full' type="email" name='email' value={formData.email} onChange={(e)=>{setFormData({...formData, email: e.target.value})}} placeholder='Enter Your Email....' required={true} />
      </div>

      <div className='py-3'>
      <label htmlFor="phone" className=' font-semibold text-[20px] d-flex'>Your Phone</label>
      <input className='bg-gray-500 py-1 rounded-lg text-white px-0.5 flex w-full'  type="tel" name='phone' value={formData.phone} onChange={(e)=>{setFormData({...formData, phone: e.target.value})}} placeholder='Enter Your Phone....' required={true} />
      </div>

      <div className='py-3'>
      <label htmlFor="Message" className=' font-semibold text-[20px] d-flex'>Your Message</label>
      <textarea className='w-full p-2 rounded-md text-white bg-gray-500' rows="4" name='message' value={formData.message} onChange={(e)=>{setFormData({...formData, message: e.target.value})}} placeholder='Enter Your Message....' required={true}></textarea>
      </div>

     <div className='py-3'>
      
      <button type="submit" className='w-[100%] bg-gray-900 py-2 text-white font-bold text-lg hover:bg-gray-300 hover:text-black rounded-md '>
        {formData._id ? "Update Enquiry" : "Submit Enquiry"}
      </button>
     </div>
    </form>

  </div>

    <Enquiry_List data={data} FetchEnquiries={FetchEnquiries} setFormData={setFormData} />
</div>
</div>
  )
}

export default Enquiry