export default function Landing() {
  return (
    <div style={{
      background:'#0B0F14', 
      minHeight:'100vh', 
      display:'flex', 
      flexDirection:'column', 
      alignItems:'center', 
      justifyContent:'center', 
      textAlign:'center', 
      color:'white'
    }}>
      <h1 style={{fontSize:'64px', fontWeight:'800', color:'#22d3ee', marginBottom:'20px'}}>AbTalks</h1>
      <p style={{fontSize:'28px', marginBottom:'10px'}}>60-Day Mastery Challenge</p>
      <p style={{color:'#94a3b8', fontSize:'18px', marginBottom:'40px'}}>Unlock your future, one day at a time.</p>
      <a 
        href="/dashboard" 
        style={{
          background:'linear-gradient(90deg, #06b6d4, #22d3ee)', 
          color:'white', 
          padding:'18px 48px', 
          borderRadius:'16px', 
          fontWeight:'bold', 
          fontSize:'20px', 
          textDecoration:'none',
          boxShadow:'0 0 25px rgba(6,182,212,0.6)',
          transition:'all 0.3s'
        }}
      >
        Start Now →
      </a>
    </div>
  )
}