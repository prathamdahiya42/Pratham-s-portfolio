export default function SectionDivider() {
  return (
    <div style={{ position: 'relative', height: 2, margin: '0 auto', maxWidth: 800, overflow: 'visible' }}>
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(108,99,255,0.5), rgba(0,217,255,0.3), transparent)',
      }} />
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 8, height: 8, borderRadius: '50%',
        background: '#6C63FF',
        boxShadow: '0 0 12px 4px rgba(108,99,255,0.6)',
      }} />
    </div>
  );
}
