import './App.css'
import Card from './components/Card'

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        'https://pngimg.com/uploads/meta/meta_PNG12.png',
      companyName: 'Meta',
      datePosted: '5 days ago',
      post: 'Frontend Engineer',
      tag1: 'Full Time',
      tag2: 'Junior Level',
      pay: '$65/hour',
      location: 'Menlo Park, USA',
    },
    {
      brandLogo:
        'https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg',
      companyName: 'Amazon',
      datePosted: '2 weeks ago',
      post: 'Backend Engineer',
      tag1: 'Full Time',
      tag2: 'Mid Level',
      pay: '$70/hour',
      location: 'Hyderabad, India',
    },
    {
      brandLogo:
        'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
      companyName: 'Apple',
      datePosted: '3 weeks ago',
      post: 'iOS Developer',
      tag1: 'Part Time',
      tag2: 'Senior Level',
      pay: '$90/hour',
      location: 'Cupertino, USA',
    },
    {
      brandLogo:
        'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
      companyName: 'Netflix',
      datePosted: '10 days ago',
      post: 'Machine Learning Engineer',
      tag1: 'Full Time',
      tag2: 'Senior Level',
      pay: '$110/hour',
      location: 'Los Gatos, USA',
    },
    {
      brandLogo:
        'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg',
      companyName: 'Google',
      datePosted: '1 week ago',
      post: 'Cloud Solution Architect',
      tag1: 'Full Time',
      tag2: 'Mid Level',
      pay: '$85/hour',
      location: 'Bangalore, India',
    },
    {
  brandLogo:
    'https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-1967.jpg',
  companyName: 'IBM',
  datePosted: '2 days ago',
  post: 'AI Research Engineer',
  tag1: 'Full Time',
  tag2: 'Senior Level',
  pay: '$95/hour',
  location: 'New York, USA',
},
{
  brandLogo:
    'https://www.pngplay.com/wp-content/uploads/13/Tesla-Logo-PNG-HD-Quality.png',
  companyName: 'Tesla',
  datePosted: '6 days ago',
  post: 'Software Engineer',
  tag1: 'Full Time',
  tag2: 'Mid Level',
  pay: '$80/hour',
  location: 'Austin, USA',
},
{
  brandLogo:
    'https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg',
  companyName: 'NVIDIA',
  datePosted: '3 days ago',
  post: 'GPU Programmer',
  tag1: 'Full Time',
  tag2: 'Senior Level',
  pay: '$120/hour',
  location: 'Santa Clara, USA',
},
{
  brandLogo:
    'https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg',
  companyName: 'Oracle',
  datePosted: '8 days ago',
  post: 'Database Administrator',
  tag1: 'Full Time',
  tag2: 'Mid Level',
  pay: '$70/hour',
  location: 'Mumbai, India',
},
    {
      brandLogo:
        'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
      companyName: 'Microsoft',
      datePosted: '4 days ago',
      post: 'Data Scientist',
      tag1: 'Full Time',
      tag2: 'Junior Level',
      pay: '$75/hour',
      location: 'Redmond, USA',
    },
  ]

  return (
    <div className="parent">
      {jobOpenings.map((elem, idx) => (
        <Card
          key={idx}
          company={elem.companyName}
          datePosted={elem.datePosted}
          post={elem.post}
          tag1={elem.tag1}
          tag2={elem.tag2}
          brandLogo={elem.brandLogo}
          pay={elem.pay}
          location={elem.location}
        />
      ))}
    </div>
  )
}

export default App