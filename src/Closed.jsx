import { Link } from 'react-router-dom';

export default function Closed() {
  return (
    <div style={{
      minHeight: 'calc(100vh - var(--top-nav-height))',
      paddingTop: 'var(--top-nav-height)',
      display: 'grid', placeItems: 'center', color: '#fff'
    }}>
      <div style={{
        background:'#1a0e2a', border:'1px solid rgba(255,255,255,0.1)',
        padding:'1.25rem 1.5rem', borderRadius:14, textAlign:'center',
        boxShadow:'0 0 18px rgba(0,204,255,0.18)'
      }}>
        <h2 style={{margin:'0 0 .5rem', color:'#ff6666'}}>🛑 We’re Closed</h2>
        <p>Please check back during open hours.</p>
        <Link to="/" style={{display:'inline-block', marginTop:'1rem', color:'#00ccff'}}>Go Home</Link>
      </div>
    </div>
  );
}
