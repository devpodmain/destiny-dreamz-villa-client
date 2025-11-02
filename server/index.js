const express = require('express')
const app = express()
const cors = require('cors')
app.use(express.json())
app.use(cors())

const PORT = 3000

const studentsData = [
  { studentName: 'Bala', studentAge: 16, studentClass: '10th Standard'},
  { studentName: 'Asif', studentAge: 18, studentClass: '12th Standard'},
  { studentName: 'Sunil', studentAge: 10, studentClass: '9th Standard'},
  { studentName: 'Naga', studentAge: 8, studentClass: '6th Standard'},
]


app.get('/getstudents', (req, res) => 
  res.json(studentsData)
)


app.listen(PORT, ()=> 
  console.log(`http://localhost:${PORT}`)
)