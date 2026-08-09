<<<<<<< HEAD
import { Link } from 'react-router-dom'
import mockUser from '../data/mockUser.json'

export default function Dashboard() {
  const { name, track, currentDay, streak } = mockUser
  const progress = (currentDay / 60) * 100

  return (
    <div style={{background:'#0B0F14', minHeight:'100vh', padding:'40px', color:'white'}}>
      <div style={{maxWidth:'800px', margin:'0 auto'}}>
        <h1 style={{fontSize:'36px', fontWeight:'bold', marginBottom:'20px'}}>Welcome, {name}! 👋</h1>
        
        <div style={{background:'#1a2332', padding:'24px', borderRadius:'16px', marginBottom:'20px', border:'1px solid #22d3ee'}}>
          <p style={{color:'#94a3b8'}}>Track</p>
          <p style={{fontSize:'24px', fontWeight:'bold', color:'#22d3ee'}}>{track}</p>
        </div>

        <div style={{background:'#1a2332', padding:'24px', borderRadius:'16px', marginBottom:'20px'}}>
          <p>Day <span style={{color:'#22d3ee', fontWeight:'bold'}}>{currentDay}</span> of 60</p>
          <div style={{background:'#334155', height:'12px', borderRadius:'10px', marginTop:'10px'}}>
            <div style={{background:'linear-gradient(90deg, #06b6d4, #22d3ee)', height:'12px', borderRadius:'10px', width:`${progress}%`}}></div>
          </div>
          <p style={{marginTop:'10px'}}>🔥 {streak} Day Streak</p>
        </div>

        <Link 
          to="/day/12" 
          style={{
            display:'inline-block',
            background:'linear-gradient(90deg, #06b6d4, #22d3ee)', 
            color:'white', 
            padding:'16px 32px', 
            borderRadius:'12px', 
            fontWeight:'bold', 
            fontSize:'18px', 
            textDecoration:'none'
          }}
        >
          Continue Day {currentDay} →
        </Link>
      </div>
    </div>
  )
=======
import { Link } from 'react-router-dom'
import mockUser from '../data/mockUser.json'

export default function Dashboard() {
  const { name, track, currentDay, streak } = mockUser
  const progress = (currentDay / 60) * 100

  return (
    <div style={{background:'#0B0F14', minHeight:'100vh', padding:'40px', color:'white'}}>
      <div style={{maxWidth:'800px', margin:'0 auto'}}>
        <h1 style={{fontSize:'36px', fontWeight:'bold', marginBottom:'20px'}}>Welcome, {name}! 👋</h1>
        
        <div style={{background:'#1a2332', padding:'24px', borderRadius:'16px', marginBottom:'20px', border:'1px solid #22d3ee'}}>
          <p style={{color:'#94a3b8'}}>Track</p>
          <p style={{fontSize:'24px', fontWeight:'bold', color:'#22d3ee'}}>{track}</p>
        </div>

        <div style={{background:'#1a2332', padding:'24px', borderRadius:'16px', marginBottom:'20px'}}>
          <p>Day <span style={{color:'#22d3ee', fontWeight:'bold'}}>{currentDay}</span> of 60</p>
          <div style={{background:'#334155', height:'12px', borderRadius:'10px', marginTop:'10px'}}>
            <div style={{background:'linear-gradient(90deg, #06b6d4, #22d3ee)', height:'12px', borderRadius:'10px', width:`${progress}%`}}></div>
          </div>
          <p style={{marginTop:'10px'}}>🔥 {streak} Day Streak</p>
        </div>

        <Link 
          to="/day/12" 
          style={{
            display:'inline-block',
            background:'linear-gradient(90deg, #06b6d4, #22d3ee)', 
            color:'white', 
            padding:'16px 32px', 
            borderRadius:'12px', 
            fontWeight:'bold', 
            fontSize:'18px', 
            textDecoration:'none'
          }}
        >
          Continue Day {currentDay} →
        </Link>
      </div>
    </div>
  )
>>>>>>> 983abdd (fix imports)
}