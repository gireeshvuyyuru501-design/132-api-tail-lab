// API Tail Lab — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==1 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  s.q=[...(s.q||[]),a].slice(-30);
  let v=s.q.slice().sort((x,y)=>x-y);
  return [.5,.9,.95].map(p=>v[Math.ceil(p*v.length)-1])
}
if(typeof module!=='undefined')module.exports=score
