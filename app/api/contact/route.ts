import {NextResponse} from 'next/server';
export async function POST(request:Request){
 const origin=request.headers.get('origin');
 let sameOrigin=false;
 try{sameOrigin=!!origin&&new URL(origin).host===request.headers.get('host')}catch{}
 if(!sameOrigin)return NextResponse.json({error:'送信元を確認できません'},{status:403});
 let body;try{body=await request.json()}catch{return NextResponse.json({error:'入力内容をご確認ください'},{status:400})}
 if(!body||typeof body!=='object')return NextResponse.json({error:'入力内容をご確認ください'},{status:400});
 const {name,email,phone,subject,message}=body;
 if(typeof name!=='string'||!name.trim()||name.length>100||typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof message!=='string'||!message.trim()||message.length>5000||typeof subject!=='string'||subject.length>100||typeof phone!=='string'||phone.length>254)return NextResponse.json({error:'入力内容をご確認ください'},{status:400});
 const endpoint=process.env.CONTACT_WEBHOOK_URL;
 if(!endpoint)return NextResponse.json({error:'メール送信の設定が完了していません お手数ですが、0957-34-2062までお電話ください'},{status:503});
 try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',...(process.env.CONTACT_WEBHOOK_TOKEN?{Authorization:`Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}`}:{})},body:JSON.stringify({name,email,phone,subject,message}),signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error('delivery failed');return NextResponse.json({ok:true})}catch{return NextResponse.json({error:'送信できませんでした 時間をおいて再度お試しいただくか、お電話でお問い合わせください'},{status:502})}
}
