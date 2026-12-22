import Card from './components/Card.jsx'

const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://imgs.search.brave.com/IEVm-jXm8fqTB8_sBrFF5mP5h1DkJEZCdii2h-CVSw4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/bWFrZXJyLmFpL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MjQvMDEvZ29vZ2xl/LWxvZ28tMTAyNHg2/MTUucG5n",
     companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$35/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/zbogUhw21_N-WqusoGN5ExU4yeaA6CPnKX42TSjVDBY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/ZG93bmxvYWQub3Jn/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDE0/LzA0L21pY3Jvc29m/dC1sb2dvLTEucG5n",
     companyName: "Microsoft",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/oT2yGQsI2IxiRXtIQI96DSe0B-FPJ5p4VROWiiShCww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZmluZXByaW50YXJ0/LmNvbS9pbWFnZXMv/YmxvZy9hbWF6b24t/bG9nby9hbWF6b25f/bG9nb19oaXN0b3J5/XzUuanBn",
     companyName: "Amazon",
    datePosted: "10 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/upH67BtiGv9JthZiF0it9RMKxoZXwDoglzvlG4sMV9k/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tdmVj/dG9yL21ldGEtY29t/cGFueS1sb2dvXzI2/NTMzOS02NjcuanBn/P2dhPUdBMS4xLjUz/OTQ0NTQ2OC4xNzk3/ODUzNDM4JnNlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw",
     companyName: "Meta",
    datePosted: "7 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Remote, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/U5277xNPG9OFzKoo_fq0Uc7ss2_upkjM5EK2D9os9nM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbmRp/ZWdyb3VuZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjQv/MDMvaW5kaWVibG9n/LWFwcGxlLWxvZ28t/NS5qcGc",
     companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/7R6Pdj4-JsVhAvtgH3kjxqKcw8KeUdBdd_wG8xlrF9M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmlu/c2lkZXIuY29tLzYz/MGNlMmZmNDE3YTBh/MDAxOTEwODEzOD93/aWR0aD02MDAmZm9y/bWF0PWpwZWcmYXV0/bz13ZWJw",
     companyName: "Netflix",
    datePosted: "12 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Remote, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/0BdlIB9JzaH31qI0ch4eRJIDa2tTk7YFGArXCy1OZYA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly8xMDAw/bWFyY2FzLm5ldC93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMC8w/MS9BZG9iZS1zeW1i/b2xvLTUwMHgyODEu/anBn",
     companyName: "Adobe",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Dkv438IIpFR_uu-oxZyjCYDwACBpLrCtOPLT8UYfWdE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5kZXNpZ25ydXNo/LmNvbS9pbnNwaXJh/dGlvbl9pbWFnZXMv/MTM0OTMwL2NvbnZl/cnNpb25zL18xNTEy/NTEyOTc5Xzk1Ml9p/bWItY2xpcGFydC0x/LWRlc2t0b3AuanBn",
    companyName: "IBM",
    datePosted: "8 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/CtpaKXm_uFOqR-c7TAJDm2hdPLA6fS6oFLB8xXh7lC4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZGVzaWduZW5sYXNz/ZW4uZGUvYmxvZy93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNC8w/My8wMS1udmlkaWEt/bG9nby1ob3Jpei01/MDB4MjAwLTJjNTAt/ZC1lZGl0ZWQucG5n",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/f0L_tsPDI-2vB9zJosXMmTQahgjjeT12mmvZwUO-_dw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2YyL2Ix/L2RlL2YyYjFkZTVj/MDE4YWEzMTUxZGZl/Y2M4Y2YzNzRjNjE5/LmpwZw",
    companyName: "Salesforce",
    datePosted: "9 days ago",
    post: "MERN Stack Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$32/hr",
    location: "Gurgaon, India"
  }
];

  return (
    <div className='parent'>
    {jobOpenings.map(function(elem, idx){
     
     return <div key={idx}>
      <Card company={elem.companyName} 
            datePosted={elem.datePosted}
            post={elem.post} tag1={elem.tag1}
            tag2={elem.tag2} brandLogo={elem.brandLogo}
            pay={elem.pay} />
     </div>
    })}
       
    </div>
  )
}

export default App