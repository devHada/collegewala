async function readBody(req){
  if(req.body&&typeof req.body==='object')return req.body;
  if(typeof req.body==='string')return JSON.parse(req.body||'{}');
  let raw='';
  for await(const chunk of req)raw+=chunk;
  return raw?JSON.parse(raw):{};
}
function sendError(res,status,error){
  res.setHeader('Cache-Control','no-store');
  return res.status(status).json({error});
}
export default async function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'){
    res.setHeader('Allow','POST');
    return res.status(405).json({error:'Method not allowed.'});
  }
  const key=process.env.GROQ_API_KEY;
  if(!key)return sendError(res,503,'Groq is not configured. Add GROQ_API_KEY to Vercel Environment Variables, then redeploy.');
  let payload;
  try{payload=await readBody(req)}catch{return sendError(res,400,'Request body must be valid JSON.')}
  const question=typeof payload.question==='string'?payload.question.trim():'';
  if(!question)return sendError(res,400,'Ask a question first.');
  if(question.length>4000)return sendError(res,413,'Keep the question under 4,000 characters.');
  const context=Array.isArray(payload.context)?payload.context.slice(0,5):[];
  let upstream;
  try{
    upstream=await fetch('https://api.groq.com/openai/v1/chat/completions',{
      method:'POST',
      headers:{authorization:`Bearer ${key}`,'content-type':'application/json'},
      body:JSON.stringify({
        model:process.env.GROQ_MODEL||'openai/gpt-oss-120b',
        temperature:.45,
        max_tokens:600,
        messages:[
          {role:'system',content:'You are CollegeWalle, a practical student college and admissions guide for India. Write every answer in clean, readable Markdown using this structure: start with a one sentence direct answer; then use short ## headings such as Best options, How to proceed, or What to verify; use concise bullet lists for details; finish with a one sentence next step. Never use Markdown tables, pipe characters, or horizontal rules. Keep paragraphs short. Never invent current dates, cutoffs, fees, or eligibility; mark estimates clearly and ask the student to verify time-sensitive details with official institutions. You do not provide internal admin monitoring.'},
          {role:'user',content:`Student question: ${question}\nOptional matching college context: ${JSON.stringify(context)}`}
        ]
      }),
      signal:AbortSignal.timeout(25000)
    });
  }catch{return sendError(res,502,'Could not reach Groq right now. Please try again in a moment.')}
  let result;
  try{result=await upstream.json()}catch{return sendError(res,502,`Groq returned an unreadable response (HTTP ${upstream.status}).`)}
  if(!upstream.ok)return sendError(res,502,result.error?.message||`Groq request failed (HTTP ${upstream.status}).`);
  const content=result.choices?.[0]?.message?.content;
  const answer=typeof content==='string'?content:Array.isArray(content)?content.map(part=>part.text||'').join('').trim():'';
  if(!answer)return sendError(res,502,'Groq did not return an answer. Please try again.');
  return res.status(200).json({answer});
}
