import 'dotenv/config';
import assert from 'node:assert/strict';
import {PrismaClient} from '@prisma/client';
const db=new PrismaClient();
try {
 const [info]=await db.$queryRaw`SELECT current_database() AS name`;
 assert.equal(info.name,'service_centre_ng');
 const migrations=await db.$queryRaw`SELECT count(*)::int AS total FROM "_prisma_migrations" WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL`;
 assert.equal(migrations[0].total,7);
 const marker='NEON_SETUP_ROLLBACK_TEST';
 try {await db.$transaction(async tx=>{
 const created=await tx.contactSubmission.create({data:{name:'Setup verification',email:'setup-test@example.invalid',subject:marker,message:'Temporary transaction to verify database persistence.'}});
 const saved=await tx.contactSubmission.findUnique({where:{id:created.id}});
 assert.equal(saved?.subject,marker);
 throw new Error(marker);
 });}catch(error){if(error.message!==marker)throw error;}
 assert.equal(await db.contactSubmission.count({where:{subject:marker}}),0);
 console.log('PASS: Service Centre database connection; 7 migrations; enquiry write/read; rollback left no test data.');
 console.log(JSON.stringify({admins:await db.adminUser.count(),products:await db.product.count(),enquiries:await db.contactSubmission.count()}));
}finally{await db.$disconnect();}
