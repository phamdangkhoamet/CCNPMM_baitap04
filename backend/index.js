const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const FormDataModel = require ('./models/FormData');


const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/practice_mern');

app.post('/register', (req, res)=>{
    // To post / insert data into database

    const {email, password} = req.body;
    FormDataModel.findOne({email: email})
    .then(user => {
        if(user){
            res.json("Already registered")
        }
        else{
            FormDataModel.create(req.body)
            .then(log_reg_form => res.json(log_reg_form))
            .catch(err => res.json(err))
        }
    })
    
})

app.post('/login', (req, res)=>{
    // To find record from the database
    const {email, password} = req.body;
    FormDataModel.findOne({email: email})
    .then(user => {
        if(user){
            // If user found then these 2 cases
            if(user.password === password) {
                res.json("Success");
            }
            else{
                res.json("Wrong password");
            }
        }
        // If user not found then 
        else{
            res.json("No records found! ");
        }
    })
})

// Forgot Password
app.post('/forgot-password', async (req, res) => {
    const { email, newPassword } = req.body;

    try {
        const user = await FormDataModel.findOne({ email: email });

        if (!user) {
            return res.json("No records found!");
        }

        user.password = newPassword;  
        await user.save();

        res.json("Password updated successfully!");
    } catch (err) {
        res.status(500).json("Error updating password: " + err);
    }
});


app.listen(3001, () => {
    console.log("Server listining on http://127.0.0.1:3001");

});