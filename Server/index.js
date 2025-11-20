let express = require("express");
let mongoose = require('mongoose');
const enquiryRouter = require("./App/Routes/web/enquiryRoutes");
require('dotenv').config();  //to use environment variables
let app = express();
let cors = require('cors');    

app.use(cors());   //middleware for CORS policy
app.use(express.json());

app.use('/api', enquiryRouter);       //starting point for routes


//connect to mongoose and database
mongoose.connect(process.env.DBURL,)
    .then(() => {console.log('MongoDB connected'); app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });})
    .catch(err => console.log(err));