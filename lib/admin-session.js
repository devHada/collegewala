import crypto from 'node:crypto';

const cookieName='cw_admin';
function secret(){return process.env.ADMIN_SESSION_SECRET||process.env.ADMIN_PASSWORD||''}
function signature(value){return crypto.createHmac('sha256',secret()).update(value).digest('base64url')}
export function createAdminCookie(email){const exp=Date.now()+8*60*60*1000,body=Buffer.from(`${email}|${exp}`).toString('base64url'),token=`${body}.${signature(body)}`,secure=process.env.NODE_ENV==='production'?'; Secure':'';return `${cookieName}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800${secure}`}
export function isAdminRequest(req){const credentials=process.env.ADMIN_EMAIL?.trim(),key=secret();if(!credentials||!key)return false;const token=(req.headers.cookie||'').match(/(?:^|;\s*)cw_admin=([^;]+)/)?.[1];if(!token)return false;const [body,sig]=token.split('.');if(!body||!sig)return false;const expected=signature(body);if(sig.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(expected)))return false;try{const [email,exp]=Buffer.from(body,'base64url').toString().split('|');return email===credentials&&Number(exp)>Date.now()}catch{return false}}
