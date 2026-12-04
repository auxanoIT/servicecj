import {ImageResponse} from 'next/og';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
export const runtime='nodejs';
export const alt='Service Centre NG Limited — Your Technology Partner';
export const size={width:1200,height:630};
export const contentType='image/png';
export default async function Image(){const logo=await readFile(path.join(process.cwd(),'public/brand/service-centre-horizontal-compact-v2.png'));return new ImageResponse(<div style={{width:'100%',height:'100%',background:'#ffffff',display:'flex',flexDirection:'column',padding:'70px',color:'#08234a',fontFamily:'Arial, sans-serif',justifyContent:'center'}}><div style={{display:'flex',position:'relative',height:210,width:1060,overflow:'hidden'}}><img src={'data:image/png;base64,'+logo.toString('base64')} width={1060} height={353} alt="Service Centre" style={{position:'absolute',top:-70,left:0}}/></div><div style={{fontSize:40,fontWeight:700,marginTop:30}}>Your Technology Partner</div><div style={{fontSize:26,color:'#56667c',marginTop:18}}>Laptop sales, computer repairs & IT support</div><div style={{fontSize:24,color:'#006cdb',marginTop:32}}>servicecentre.com.ng</div></div>,size)}
