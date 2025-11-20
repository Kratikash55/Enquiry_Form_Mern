import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableHeadCell,
  TableBody,
  TableCell,
} from "flowbite-react";
  import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";

const Enquiry_List = ({ data,setFormData,FetchEnquiries}) => {

  let deleteEnquiry = async (id) => {
    await axios
      .delete(`http://localhost:8000/api/delenquiry/${id}`) //delete enquiry by id
      .then((res) => {
        if (res.status === 200) {
          //success response
          toast.success("Enquiry Deleted Successfully");
          FetchEnquiries();
          window.location.reload(); //reload page to reflect changes
        }
      })
      .catch((err) => {
        console.log("Error deleting enquiry", err);
      });
  };

  let editRow = (item) => {
    axios
      .get(`http://localhost:8000/api/singleenquiry/${item}`) //fetch single enquiry by id
      .then((res) => {
        setFormData(res.data.data);
      })
      .catch((err) => {
        console.log("Error fetching enquiry", err);
      });
  };


  return (
    <div>
      {/* Left Side */}
      <ToastContainer />
      <div className="bg-gray-400 p-4">
        <h1 className="text-[25px] font-bold mb-4">Enquiry List</h1>

        <div className="overflow-x-auto">
          <Table>
            <TableHead>
              <TableRow>
                <TableHeadCell>Sr No</TableHeadCell>
                <TableHeadCell>Name</TableHeadCell>
                <TableHeadCell>Email</TableHeadCell>
                <TableHeadCell>Phone</TableHeadCell>
                <TableHeadCell>Message</TableHeadCell>
                <TableHeadCell>Edit</TableHeadCell>
                <TableHeadCell>Delete</TableHeadCell>
              </TableRow>
            </TableHead>

            <TableBody className="divide-y">
              {
                data.length >= 1 ? 
                data.map((item, index) => {
                  return( <> 
                  <TableRow key={item._id} className="bg-white dark:border-gray-700 dark:bg-gray-800 text-white">
                  <TableCell className="whitespace-nowrap font-medium text-white dark:text-white">
                    {index + 1}
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>
                    <button
                      className="font-medium text-blue-600 hover:underline"
                      onClick={() => editRow(item._id)}
                    >
                      Edit
                    </button>
                  </TableCell>
                  <TableCell>
                    <button
                      className="font-medium text-red-600 hover:underline"
                      onClick={() => {
                        deleteEnquiry(item._id);
                      }}
                    >
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
                  </> )
                })
                :
                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800"> 
                  <TableCell
                    colSpan={7}
                    className="whitespace-nowrap font-medium text-white dark:text-white text-center"
                  >
                    No Enquiries Found
                  </TableCell>
                </TableRow>

              }
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Enquiry_List;
