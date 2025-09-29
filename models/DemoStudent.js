var mongoose = require('mongoose');

//Schema
var DemoStudentSchema = mongoose.Schema({
    sname: String,
    semail: String,
    smobile: Number
});

//Model
var DemoStudentModel = mongoose.model('DemoStudent', DemoStudentSchema)

module.exports = DemoStudentModel