import {isAdminRequest} from '../../lib/admin-session.js';
export default function handler(req,res){res.setHeader('Cache-Control','no-store');if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed.'})}return isAdminRequest(req)?res.status(200).json({ok:true}):res.status(401).json({error:'Sign in as an administrator.'})}
