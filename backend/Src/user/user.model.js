import {model, Schema} from "mongoose";
import bcrypt  from "bcrypt";


const UserSchema = new Schema({
    fullname:{
        type :String,
        require :true,
        lowercase :true,
        trim :true
    },

    mobile:{
        type :String,
        require :true,       
        trim :true
    },

    email:{
        type :String,
        require :true,       
        trim :true,
        unique :true
    },
    password:{
        type :String,
        require :true,       
        trim :true
    },
    status:{
        type :Boolean,
        default: false,             
    },
    role:{
        type :String,
        default:"user",       
        enum :['user']
    }

},{timestamps:true});


UserSchema.pre('save', async function(next){
    const hashedpass = await bcrypt.hash(this.password.toString(),12);
    this.password=hashedpass;
    

});

const  UserModel =model('User', UserSchema);
export default UserModel;