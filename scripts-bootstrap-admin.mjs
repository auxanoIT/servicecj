import 'dotenv/config';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import {PrismaClient} from '@prisma/client';
const email='info@servicecentre.com.ng';
const db=new PrismaClient();
try {
 const existing=await db.adminUser.findUnique({where:{email}});
 let password=process.env.ADMIN_SEED_PASSWORD;
 if(existing&&!password)throw new Error('Admin already exists; password reset was not performed.');
 if(!password)password=crypto.randomBytes(24).toString('base64url');
 const envPath=new URL('./.env',import.meta.url);
 let env=await fs.readFile(envPath,'utf8');
 for(const [key,value] of Object.entries({ADMIN_SEED_NAME:'Service Centre Admin',ADMIN_SEED_EMAIL:email,ADMIN_SEED_PASSWORD:password})){
 const line=key+'='+value;const pattern=new RegExp('^'+key+'=.*$','m');
 env=pattern.test(env)?env.replace(pattern,line):env.trimEnd()+'\n'+line+'\n';
 }
 if(existing){assert.equal(existing.isActive,true);assert.equal(existing.role,'SUPER_ADMIN');assert.equal(await bcrypt.compare(password,existing.passwordHash),true,'Stored password does not match; account was not reset.');}
 else{await fs.writeFile(envPath,env);await db.adminUser.create({data:{name:'Service Centre Admin',email,passwordHash:await bcrypt.hash(password,12),role:'SUPER_ADMIN',isActive:true}});}
 const admin=await db.adminUser.findUniqueOrThrow({where:{email}});
 assert.equal(await bcrypt.compare(password,admin.passwordHash),true);
 assert.equal(await bcrypt.compare('deliberately-wrong-password',admin.passwordHash),false);
 console.log('PASS: active SUPER_ADMIN '+email+'; correct password verified; incorrect password rejected. Password stored only in gitignored .env.');
}finally{await db.$disconnect();}
