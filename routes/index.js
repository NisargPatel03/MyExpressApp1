var express = require('express');
var router = express.Router();

//Import DemoStudent Model
var DemoStudentModel = require('../models/DemoStudent')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/add-student', function(req,res,next){
  res.render('add-student')
})

router.post('/add-student-process', function(req,res, next){
  var studentData = {
    sname: req.body.txt1,
    semail: req.body.txt2,
    smobile: req.body.txt3
  }

  //Assign Data to Model
  var myData = DemoStudentModel(studentData)

  //Save in Database
  myData.save()
  .then(()=> {
    res.send("Data Added Successfully")
  })
  .catch((err)=> {
    res.send("Error",+err)
  })
})

router.get('/display-student', function(req, res, next){
  DemoStudentModel.find()
  .then((data)=> {
    console.log(data)
    res.render('display-student', {myData: data})
  })
  .catch(err => console.log(err))
})

module.exports = router;
