<<<<<<< HEAD
import { challenge } from '../data/mockData'
import { Link } from 'react-router-dom'

export default function ChallengeDay() {
  return (
    <div style={{background:'#0B0F14', minHeight:'100vh', padding:'40px', color:'white'}}>
      <div style={{maxWidth:'800px', margin:'0 auto'}}>
        <p style={{color:'#94a3b8'}}>Day {challenge.day}</p>
        
        <h1 style={{fontSize:'36px', fontWeight:'bold', marginBottom:'10px', color:'#22d3ee'}}>
          {challenge.title}
        </h1>
        
        <div style={{background:'#1a2332', padding:'24px', borderRadius:'16px', marginTop:'20px'}}>
          <h2 style={{fontSize:'20px', fontWeight:'bold', marginBottom:'12px'}}>Today's Mission 🎯</h2>
          <p style={{color:'#cbd5e1', lineHeight:'1.6'}}>{challenge.description}</p>
          
          <h3 style={{marginTop:'20px', fontWeight:'bold'}}>Resources:</h3>
          <ul style={{marginTop:'8px'}}>
            {challenge.resources.map((link, i) => (
              <li key={i}><a href={link} style={{color:'#22d3ee'}} target="_blank">{link}</a></li>
            ))}
          </ul>
        </div>

        <a 
          href={challenge.submitLink}
          style={{
            display:'inline-block',
            background:'linear-gradient(90deg, #06b6d4, #22d3ee)', 
            color:'white', 
            padding:'16px 32px', 
            borderRadius:'12px', 
            fontWeight:'bold', 
            fontSize:'18px', 
            textDecoration:'none',
            marginTop:'20px'
          }}
        >
          Submit Challenge →
        </a>

        <Link to="/dashboard" style={{display:'block', marginTop:'20px', color:'#94a3b8'}}>← Back to Dashboard</Link>
      </div>
    </div>
  )
=======
import { challenge } from '../data/mockData'
import { Link } from 'react-router-dom'

export default function ChallengeDay() {
  return (
    <div style={{background:'#0B0F14', minHeight:'100vh', padding:'40px', color:'white'}}>
      <div style={{maxWidth:'800px', margin:'0 auto'}}>
        <p style={{color:'#94a3b8'}}>Day {challenge.day}</p>
        
        <h1 style={{fontSize:'36px', fontWeight:'bold', marginBottom:'10px', color:'#22d3ee'}}>
          {challenge.title}
        </h1>
        
        <div style={{background:'#1a2332', padding:'24px', borderRadius:'16px', marginTop:'20px'}}>
          <h2 style={{fontSize:'20px', fontWeight:'bold', marginBottom:'12px'}}>Today's Mission 🎯</h2>
          <p style={{color:'#cbd5e1', lineHeight:'1.6'}}>{challenge.description}</p>
          
          <h3 style={{marginTop:'20px', fontWeight:'bold'}}>Resources:</h3>
          <ul style={{marginTop:'8px'}}>
            {challenge.resources.map((link, i) => (
              <li key={i}><a href={link} style={{color:'#22d3ee'}} target="_blank">{link}</a></li>
            ))}
          </ul>
        </div>

        <a 
          href={challenge.submitLink}
          style={{
            display:'inline-block',
            background:'linear-gradient(90deg, #06b6d4, #22d3ee)', 
            color:'white', 
            padding:'16px 32px', 
            borderRadius:'12px', 
            fontWeight:'bold', 
            fontSize:'18px', 
            textDecoration:'none',
            marginTop:'20px'
          }}
        >
          Submit Challenge →
        </a>

        <Link to="/dashboard" style={{display:'block', marginTop:'20px', color:'#94a3b8'}}>← Back to Dashboard</Link>
      </div>
    </div>
  )
>>>>>>> 983abdd (fix imports)
}