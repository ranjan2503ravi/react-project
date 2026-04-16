import { useState, useEffect } from "react";

const JsonView = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const handleMessage = (event) => {
      const allowedOrigins = [
        "https://cineverse-hauj.vercel.app",
        "http://localhost:5173"
      ];

      if (!allowedOrigins.includes(event.origin)) return;
      if (!event.data?.type) return;

      const newLog = {
        step: event.data.step,
        type: event.data.type,
        details: event.data.details,
        time: event.data.time
      };

      setLogs((prev) => [...prev, newLog].slice(-50));
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

 
  const downloadJSON = () => {
    if (logs.length === 0) return alert("Pehle kuch actions toh hone do!");
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `user_actions_${new Date().getTime()}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="w-[30%] bg-[#0f0f0f] text-green-400 p-4 overflow-auto h-screen border-l border-gray-800 font-mono text-sm">
      
    
      <div className="flex flex-col gap-3 mb-6">
        <h2 className="text-white text-lg font-bold flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          📊 Live Event Tracker
        </h2>

        <div className="flex gap-2">
          
          <button 
            onClick={downloadJSON}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 px-3 rounded transition-colors"
          >
            📥 Download JSON
          </button>
          
          
          <button 
            onClick={() => setLogs([])}
            className="bg-red-900/30 hover:bg-red-900/50 text-red-400 text-xs px-3 py-1.5 rounded border border-red-900/50 transition-all"
          >
            Clear
          </button>
        </div>
      </div>

      
      <div className="flex flex-col gap-3">
        {[...logs].reverse().map((log, i) => (
          <div 
            key={i} 
            className="border border-gray-800 bg-gray-900/40 p-3 rounded-lg animate-in fade-in slide-in-from-right-2"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="bg-green-900/40 text-green-400 px-2 py-0.5 rounded text-[10px] font-bold">
                STEP {log.step}
              </span>
              <span className="text-[10px] text-gray-500 font-sans">{log.time}</span>
            </div>

            <p className="text-blue-400 font-bold mb-1">
              TYPE: <span className="text-white uppercase">{log.type}</span>
            </p>

            <div className="bg-black/50 p-2 rounded text-[11px] border border-white/5 leading-relaxed">
              {log.details?.tag && (
                <p><span className="text-gray-500">TAG:</span> {log.details.tag}</p>
              )}
              {log.details?.text && (
                <p><span className="text-gray-500">TEXT:</span> <span className="text-gray-300 italic">"{log.details.text}"</span></p>
              )}
              {log.details?.value && (
                <p><span className="text-gray-500">VALUE:</span> <span className="text-yellow-200">"{log.details.value}"</span></p>
              )}
              {log.details?.y !== undefined && (
                <p><span className="text-gray-500">SCROLL_Y:</span> {Math.round(log.details.y)}px</p>
              )}
            </div>
          </div>
        ))}

        {logs.length === 0 && (
          <div className="text-gray-700 italic text-center mt-10 font-sans">
            No events tracked yet...
          </div>
        )}
      </div>
    </div>
  );
};

export default JsonView;