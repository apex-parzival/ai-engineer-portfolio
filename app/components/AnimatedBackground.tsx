export default function AnimatedBackground() {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        
    
  
        {/* Glow */}
        <div className="absolute top-1/3 left-1/4 w-125 h-125 bg-indigo-600/20 rounded-full blur-3xl animate-pulseSlow" />
        <div className="absolute bottom-1/4 right-1/4 w-100 h-100 bg-indigo-500/10 rounded-full blur-3xl animate-pulseSlow delay-1000" />
  
      </div>
    )
  }
  