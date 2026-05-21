const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

const questions = [
  // Frontend Developer
  { role: 'Frontend Developer', skill: 'HTML', question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'None'], answer: 'Hyper Text Markup Language' },
  { role: 'Frontend Developer', skill: 'HTML', question: 'Which tag is used to create a hyperlink?', options: ['<a>', '<link>', '<href>', '<url>'], answer: '<a>' },
  { role: 'Frontend Developer', skill: 'CSS', question: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Sheets', 'None'], answer: 'Cascading Style Sheets' },
  { role: 'Frontend Developer', skill: 'CSS', question: 'Which property is used to change text color?', options: ['color', 'text-color', 'font-color', 'foreground'], answer: 'color' },
  { role: 'Frontend Developer', skill: 'JavaScript', question: 'Which keyword declares a variable in modern JS?', options: ['let', 'var', 'int', 'define'], answer: 'let' },
  { role: 'Frontend Developer', skill: 'JavaScript', question: 'What does DOM stand for?', options: ['Document Object Model', 'Data Object Model', 'Document Oriented Model', 'None'], answer: 'Document Object Model' },
  { role: 'Frontend Developer', skill: 'React', question: 'What is React?', options: ['JavaScript Library', 'Database', 'Operating System', 'Compiler'], answer: 'JavaScript Library' },
  { role: 'Frontend Developer', skill: 'React', question: 'What hook is used for state in React?', options: ['useState', 'useEffect', 'useRef', 'useContext'], answer: 'useState' },

  // Data Analyst
  { role: 'Data Analyst', skill: 'Python', question: 'Which library is used for data analysis in Python?', options: ['Pandas', 'React', 'Express', 'Django'], answer: 'Pandas' },
  { role: 'Data Analyst', skill: 'Python', question: 'What is a DataFrame?', options: ['2D data structure', 'Database', 'A loop', 'A function'], answer: '2D data structure' },
  { role: 'Data Analyst', skill: 'SQL', question: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'Structured Question Language', 'None'], answer: 'Structured Query Language' },
  { role: 'Data Analyst', skill: 'SQL', question: 'Which SQL command retrieves data?', options: ['SELECT', 'GET', 'FETCH', 'READ'], answer: 'SELECT' },
  { role: 'Data Analyst', skill: 'Statistics', question: 'What is the mean?', options: ['Average of values', 'Middle value', 'Most frequent value', 'None'], answer: 'Average of values' },
  { role: 'Data Analyst', skill: 'Statistics', question: 'What is standard deviation?', options: ['Measure of spread', 'Average value', 'Sum of values', 'None'], answer: 'Measure of spread' },

  // Cloud Engineer
  { role: 'Cloud Engineer', skill: 'AWS', question: 'What is EC2?', options: ['Virtual Server', 'Database', 'Storage Bucket', 'Network'], answer: 'Virtual Server' },
  { role: 'Cloud Engineer', skill: 'AWS', question: 'What is S3 used for?', options: ['Object Storage', 'Computing', 'Networking', 'Security'], answer: 'Object Storage' },
  { role: 'Cloud Engineer', skill: 'Linux', question: 'Which command lists files in Linux?', options: ['ls', 'dir', 'list', 'show'], answer: 'ls' },
  { role: 'Cloud Engineer', skill: 'Linux', question: 'Which command connects to a remote server?', options: ['ssh', 'connect', 'remote', 'login'], answer: 'ssh' },
  { role: 'Cloud Engineer', skill: 'Networking', question: 'What does IP stand for?', options: ['Internet Protocol', 'Internet Provider', 'Internal Protocol', 'None'], answer: 'Internet Protocol' },
  { role: 'Cloud Engineer', skill: 'Networking', question: 'What is DNS?', options: ['Domain Name System', 'Data Network Service', 'Domain Network Server', 'None'], answer: 'Domain Name System' },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await Question.deleteMany({});
    await Question.insertMany(questions);
    console.log('Questions seeded successfully!');
    process.exit();
  })
  .catch((err) => console.log(err));