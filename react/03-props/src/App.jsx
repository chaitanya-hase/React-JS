import Props from './components/Props'
var App=()=>{
  const employees = [
  {
    id: 1,
    name: "Ram Sharma",
    empId: "EMP101",
    department: "IT",
    experience: "3 Years",
    salary: "₹45,000",
    image: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Shyam Patil",
    empId: "EMP102",
    department: "HR",
    experience: "5 Years",
    salary: "₹55,000",
    image: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    id: 3,
    name: "Priya Verma",
    empId: "EMP103",
    department: "Finance",
    experience: "4 Years",
    salary: "₹60,000",
    image: "https://randomuser.me/api/portraits/women/3.jpg"
  },
  {
    id: 4,
    name: "Anjali Singh",
    empId: "EMP104",
    department: "Marketing",
    experience: "2 Years",
    salary: "₹40,000",
    image: "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    id: 5,
    name: "Rahul Mehta",
    empId: "EMP105",
    department: "Sales",
    experience: "6 Years",
    salary: "₹70,000",
    image: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    id: 6,
    name: "Sneha Joshi",
    empId: "EMP106",
    department: "UI/UX",
    experience: "3 Years",
    salary: "₹50,000",
    image: "https://randomuser.me/api/portraits/women/6.jpg"
  },
  {
    id: 7,
    name: "Amit Kulkarni",
    empId: "EMP107",
    department: "Backend",
    experience: "7 Years",
    salary: "₹80,000",
    image: "https://randomuser.me/api/portraits/men/7.jpg"
  },
  {
    id: 8,
    name: "Neha Gupta",
    empId: "EMP108",
    department: "QA",
    experience: "2 Years",
    salary: "₹42,000",
    image: "https://randomuser.me/api/portraits/women/8.jpg"
  },
  {
    id: 9,
    name: "Vikram Rao",
    empId: "EMP109",
    department: "DevOps",
    experience: "5 Years",
    salary: "₹75,000",
    image: "https://randomuser.me/api/portraits/men/9.jpg"
  },
  {
    id: 10,
    name: "Pooja Nair",
    empId: "EMP110",
    department: "Data Science",
    experience: "4 Years",
    salary: "₹68,000",
    image: "https://randomuser.me/api/portraits/women/10.jpg"
  }
];
  
  return (
  <div className='parent'>
    {employees.map((emp)=>(
      <Props
        key={emp.id}
        img={emp.image}
        name={emp.name}
        empId={emp.empId}
        department={emp.department}
        exp={emp.experience}
        salary={emp.salary}
      />
    ))}

  </div>
  
  )
}
export default App;