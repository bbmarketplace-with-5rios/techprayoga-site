import React from "react";

export default function Clients(){
  const logos = new Array(8).fill(0);
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Clientele & Sectors</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
        {logos.map((_,i)=>(
          <div key={i} className="p-4 bg-white rounded shadow flex items-center justify-center h-20">Logo</div>
        ))}
      </div>
    </div>
  );
}
