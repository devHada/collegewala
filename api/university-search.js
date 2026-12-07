import {getUniversityDirectory,isSupportedUniversityCountry} from '../lib/university-directory.js';

export default async function handler(req,res){
  if(req.method!=='GET'){
    res.setHeader('Allow','GET');
    return res.status(405).json({error:'Method not allowed.'});
  }
  const country=typeof req.query?.country==='string'?req.query.country:'India';
  if(!isSupportedUniversityCountry(country))return res.status(400).json({error:'Unsupported country.'});
  try{
    const universities=await getUniversityDirectory(country);
    return res.status(200).json({universities});
  }catch(error){
    return res.status(502).json({error:error.message||'University directory is temporarily unavailable.'});
  }
}
