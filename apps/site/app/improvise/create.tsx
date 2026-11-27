'use client';
import {announceSong} from '../generation-dock';
import {songCreditPrice} from '../../lib/credit-catalog';
import {generationAccount,GenerationAccountNotice,type GenerationAccount} from '../generation-account';
import {saveImproviseDraft,takeImproviseDraft,type ImproviseDraft} from '../../lib/improvise-draft';
import {SongFeedback} from '../music-dna/song-feedback';
import {useEffect,useRef,useState} from 'react';
import styles from '../../../../assets/manifests/improvise-styles.json';
import {GenerationProgress,type SongProgress} from '../generation-progress';
import {songRecording} from '../../lib/song-recording';
const endpoint='/api/improvise/song',historyKey='jamloom-improvise-song';
type Quote={token:string;credits:number;expiresAt:number};
export function ImproviseCreate(){
 const [file,setFile]=useState<Blob|null>(null),[name,setName]=useState(''),[preview,setPreview]=useState(''),[genre,setGenre]=useState('surprise'),[voice,setVoice]=useState('surprise');
 const [visibility,setVisibility]=useState<'public'|'private'>('private'),[open,setOpen]=useState(false);
 const [canCreate,setCanCreate]=useState<boolean|null>(null),[canPrepare,setCanPrepare]=useState(false);
 const [account,setAccount]=useState<GenerationAccount>({state:'loading'});
 const draft=useRef<Promise<ImproviseDraft|null>|null>(null);
 const sharing=visibility==='public';
 const [busy,setBusy]=useState(false),[recording,setRecording]=useState(false),[message,setMessage]=useState(''),[job,setJob]=useState<string|null>(null),[progress,setProgress]=useState<SongProgress|null>(null),[ready,setReady]=useState<string|null>(null),[quote,setQuote]=useState<Quote|null>(null);
 const recorder=useRef<MediaRecorder|null>(null),stream=useRef<MediaStream|null>(null),recordTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),dialog=useRef<HTMLDialogElement>(null),alive=useRef(true),sourceId=useRef<string|null>(null),requestId=useRef<string|null>(null),upload=useRef<AbortController|null>(null),submitting=useRef(false),cancelWanted=useRef(false);
 const fileInput=useRef<HTMLInputElement>(null),previewPlayer=useRef<HTMLAudioElement>(null);
 const locked=busy||!!job||recording;
 useEffect(()=>{let cancelled=false;draft.current??=takeImproviseDraft();void draft.current.then(value=>{if(cancelled||!value)return;setFile(value.file);setName(typeof value.name==='string'?value.name:'Your recording');setGenre(value.genre==='surprise'||value.genre in styles?value.genre:'surprise');setVoice(['surprise','female','male'].includes(value.voice)?value.voice:'surprise');setVisibility(value.visibility==='public'?'public':'private');setMessage('Your recording and choices are restored on this device.');}).catch(()=>{});return()=>{cancelled=true;};},[]);
 async function checkAccount(){setAccount({state:'loading'});const next=await generationAccount();if(alive.current){setAccount(next);if(next.state==='ready')refreshAvailability();}}
 function openPrompt(){previewPlayer.current?.pause();setMessage('');setOpen(true);void checkAccount();}
 async function signIn(){if(!file)return;setBusy(true);try{await saveImproviseDraft({file,name,genre,voice,visibility,savedAt:Date.now()});window.location.assign('/account/sign-in?callbackURL=%2Fimprovise');}catch(error){setMessage((error instanceof Error?error.message:'Could not save your draft.')+' Keep this tab open and sign in from another tab, then check your account again.');}finally{setBusy(false);}}
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;upload.current?.abort();clearTimeout(recordTimer.current);if(recorder.current?.state==='recording')recorder.current.stop();stream.current?.getTracks().forEach(t=>t.stop());};},[]);
 useEffect(()=>{if(!file)return;const url=URL.createObjectURL(file);setPreview(url);sourceId.current=null;setQuote(null);return()=>URL.revokeObjectURL(url);},[file]);
 useEffect(()=>{setQuote(null);requestId.current=null;},[genre,voice,visibility]);
 useEffect(()=>{if(open)dialog.current?.showModal();else dialog.current?.close();},[open]);
 useEffect(()=>{
  try{const id=localStorage.getItem(historyKey);if(id&&/^[a-f0-9]{32}$/.test(id))setJob(id);}catch{}
  refreshAvailability();
 },[]);
 function refreshAvailability(){
  setCanCreate(null);void fetch(endpoint,{signal:AbortSignal.timeout(10000)}).then(r=>r.ok?r.json():null).then(data=>{if(alive.current){setCanCreate(data?.creditsEnabled===true&&data?.available===true);setCanPrepare(data?.creditsEnabled===true&&data?.canPrepare===true);if(data?.active)setJob(data.active);}}).catch(()=>{if(alive.current)setCanCreate(false);});
 }
 useEffect(()=>{
  if(!job)return;let stopped=false,timer:ReturnType<typeof setTimeout>;const checkingUntil=Date.now()+60000;
  try{localStorage.setItem(historyKey,job);}catch{}
  async function poll(){
   try{const r=await fetch(endpoint+'?id='+job,{signal:AbortSignal.timeout(10000)}),data=await r.json();if(stopped)return;
    if(r.status===404&&Date.now()>checkingUntil){setJob(null);setBusy(false);setProgress(null);setMessage('This request did not start. You can try again.');localStorage.removeItem(historyKey);return;}if(!r.ok)throw Error();
    if(data.state==='queued'||data.state==='running'){if(cancelWanted.current||localStorage.getItem(historyKey+'-cancel')===job)await fetch(endpoint+'?id='+job,{method:'DELETE',headers:{'X-Jamloom-DNA':'1'},signal:AbortSignal.timeout(10000)});}
    setProgress({state:data.cancelling?'cancelling':data.state,phase:data.phase,credits:data.credits});
    if(['completed','failed','cancelled'].includes(data.state)){
     setJob(null);setBusy(false);cancelWanted.current=false;localStorage.removeItem(historyKey+'-cancel');requestId.current=null;sourceId.current=null;setQuote(null);
     if(data.state==='completed'){setReady(job);window.dispatchEvent(new Event('jamloom-dna-completed'));}return;
    }
   }catch{if(stopped)return;setProgress({state:'reconnecting'});}
   timer=setTimeout(poll,3000);
  }
  void poll();return()=>{stopped=true;clearTimeout(timer);};
 },[job]);
 async function record(){
  if(recording){recorder.current?.stop();return;}
  previewPlayer.current?.pause();setMessage('');setBusy(true);
  try{
   const audio=await navigator.mediaDevices.getUserMedia({audio:true});if(!alive.current){audio.getTracks().forEach(t=>t.stop());return;}
   stream.current=audio;const chunks:Blob[]=[];const r=new MediaRecorder(audio);recorder.current=r;
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   r.onstop=()=>{clearTimeout(recordTimer.current);audio.getTracks().forEach(t=>t.stop());recorder.current=null;stream.current=null;if(alive.current){setFile(new Blob(chunks,{type:r.mimeType}));setName('Your recording');setRecording(false);}};
   r.start();setRecording(true);recordTimer.current=setTimeout(()=>r.stop(),300000);
  }catch{setMessage('Microphone unavailable. You can upload a recording instead.');}finally{setBusy(false);}
 }
 async function post(body:unknown,submit=false){const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','X-Jamloom-DNA':'1'},body:JSON.stringify(body),signal:submit?AbortSignal.timeout(20000):upload.current?.signal});const data=await r.json();if(!r.ok)throw Error(data.error??'Could not start your song.');return data;}
 async function generate(){
  if(!file||busy||job||account.state!=='ready'||account.available<(quote?.credits??songCreditPrice('improvise',visibility).credits))return;setBusy(true);setMessage('');setProgress({state:'running',phase:'preparing'});upload.current=new AbortController();cancelWanted.current=false;
  try{
   const availability=await fetch(endpoint,{signal:upload.current.signal}),status=await availability.json();
   if(!status.signedIn){setAccount({state:'signed-out'});throw Error('Sign in with a verified account first.');}
   if(!availability.ok||!status.creditsEnabled)throw Error('Song creation is not open here yet. Your recording stays on your device.');
   if(status.balance&&status.balance.available<(quote?.credits??songCreditPrice('improvise',visibility).credits))throw Error('You need more credits before sending your recording.');
   if(status.active){setJob(status.active);setOpen(false);return;}
   // One click: when the music studio is off, the submit starts it and the song waits in line.
   if(status.available!==true&&status.canPrepare!==true){setCanCreate(false);throw Error('Song creation is temporarily unavailable. Please try again shortly. Your credits have not been used.');}
   if(!sourceId.current){
    const source=await songRecording(file);upload.current.signal.throwIfAborted();
    // The final Generate action confirms sending this recording for processing.
    const grant=await post({action:'upload',bytes:source.bytes,sha256:source.sha256,consent:true});
    const sent=await fetch(grant.url,{method:'PUT',headers:{'Content-Type':'audio/wav'},body:source.audio,signal:upload.current.signal});if(!sent.ok)throw Error('The upload didn’t finish. Your recording is still here. Try again.');sourceId.current=grant.id;
   }
   const profile={sourceId:sourceId.current,genre,voice,phrase:'',consent:true};
   let price=quote&&quote.expiresAt>Date.now()?quote:null;
   if(!price){price=await post({action:'quote',profile,visibility,publicConsent:sharing});setQuote(price);if(price!.credits>songCreditPrice('improvise',visibility).credits){setMessage(`This song needs ${price!.credits} credits. Review the price and confirm to continue.`);setProgress(null);return;}}
   requestId.current??=crypto.randomUUID().replaceAll('-','');
   submitting.current=true;try{localStorage.setItem(historyKey,requestId.current);}catch{}
   const result=await post({action:'submit',requestId:requestId.current,token:price!.token,profile,visibility,publicConsent:sharing},true);
   setJob(result.id);setProgress({state:result.state});setOpen(false);announceSong(result.id,'improvise');
  }catch(error){if(submitting.current&&requestId.current){if(alive.current){setJob(requestId.current);setOpen(false);setProgress({state:'reconnecting'});}return;}if(alive.current&&!upload.current?.signal.aborted){setProgress({state:'not-started',reason:error instanceof Error&&error.message?error.message:undefined});setMessage('');}}
  finally{submitting.current=false;setBusy(false);upload.current=null;}
 }
 async function cancel(){
  if(submitting.current&&requestId.current){cancelWanted.current=true;try{localStorage.setItem(historyKey+'-cancel',requestId.current);}catch{}setProgress({state:'cancelling'});return;}
  if(!job){upload.current?.abort();setOpen(false);setProgress({state:'cancelled'});return;}
  try{const r=await fetch(endpoint+'?id='+job,{method:'DELETE',headers:{'X-Jamloom-DNA':'1'}});if(!r.ok)throw Error();setProgress({state:'cancelling'});}catch{setMessage('Could not confirm cancellation. We’re still checking your song.');}
 }
 return <section id="improvise-create" className="improvise-create" aria-label="Create with Improvise">

  <div className="studio-grid">
   <section className="capture-panel" aria-labelledby="improvise-sound-title">
    <div className="panel-heading"><h2 id="improvise-sound-title">Your sound</h2><span className="step-label">01 / Capture</span></div>
    <div className="recorder improvise-recorder" data-recording={recording}>
     <p className="muted">Say what’s on your mind—or record a laugh, a beat or an everyday sound.</p>
     <div className="waveform-surface improvise-input">
      <svg className="improvise-mic" width="76" height="100" viewBox="0 0 76 100" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><rect x="25" y="8" width="26" height="48" rx="13"/><path d="M14 40v8a24 24 0 0 0 48 0v-8M38 72v18M24 90h28"/></svg>
      <p role="status">{recording?'Recording…':file?name:'Start with your sound'}</p>
      <span className="muted">{recording?'Press Stop when you’re ready.':file?'Ready to make something new.':'Record here or import an audio file.'}</span>
     </div>
     {preview&&!recording&&<audio ref={previewPlayer} controls src={preview} aria-label="Your recording"/>}
     <div className="capture-actions"><button className={recording?'danger':'primary'} disabled={busy||!!job} onClick={record}><span aria-hidden="true">{recording?'■':'●'}</span>{recording?'Stop recording':'Record a sound'}</button><button className="secondary" disabled={locked} onClick={()=>fileInput.current?.click()}><span aria-hidden="true">↑</span>Import audio</button><input ref={fileInput} type="file" accept="audio/*" aria-label="Import audio" hidden disabled={locked} onChange={e=>{const f=e.target.files?.[0];if(f){setFile(f);setName(f.name);setMessage('');}e.target.value='';}}/></div>
     <p className="improvise-capture-note muted">Up to 5 minutes · 100 MB. Your recording stays here until you confirm Generate.</p>
    </div>
   </section>
   <section className="direction improvise-direction" aria-labelledby="improvise-direction-title">
    <div className="panel-heading"><h2 id="improvise-direction-title">Make it yours</h2><span className="step-label">02 / Direction</span></div>
    <fieldset className="improvise-style-options" disabled={locked}><legend className="sr-only">Quick styles</legend>{[
     ['surprise','Surprise me','A fresh direction each time'],['hiphop','Hip-hop','Beats, flow & attitude'],['reggae','Reggae','Warm bass & offbeat grooves'],['edm','Electronic','Big energy & bright synths'],
    ].map(([id,title,description])=><label className="style-choice" key={id}><input type="radio" name="improvise-style" value={id} checked={genre===id} onChange={()=>setGenre(id)}/><span><strong>{title}</strong><small>{description}</small></span></label>)}</fieldset>
    <div className="improvise-selects"><div><label htmlFor="improvise-genre">All styles</label><select id="improvise-genre" value={genre} disabled={locked} onChange={e=>setGenre(e.target.value)}><option value="surprise">Surprise me</option>{Object.entries(styles).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></div><div><label htmlFor="improvise-singer">Singer</label><select id="improvise-singer" value={voice} disabled={locked} onChange={e=>setVoice(e.target.value)}><option value="surprise">Surprise me</option><option value="female">Female</option><option value="male">Male</option></select></div></div>
    <p className="muted improvise-song-note">Music with AI singing or an instrumental performance—Surprise me lets the style guide the choice. Your phrase, loop or whole short recording becomes part of the song. Choose a singer when you want vocals.</p>
    <p className="muted improvise-song-note">30–45 seconds · Inspired by your words or sound</p>
    <button className="primary generate" disabled={!file||locked} onClick={openPrompt}>Make my song <span aria-hidden="true">↗</span></button>
    <p className="muted improvise-song-note">Explore free. Sign in and review credits when you’re ready to generate.</p>
    {progress&&!open&&<GenerationProgress {...progress}/>} {!!job&&<button className="secondary" onClick={cancel}>Cancel song</button>}
    <p role="status">{!open?message:''}</p>
   </section>
  </div>
  <dialog ref={dialog} aria-labelledby="improvise-confirm-title" className="dna-generation-dialog improvise-confirm" onCancel={e=>{e.preventDefault();void cancel();}}><h2 id="improvise-confirm-title">Make your song</h2><fieldset disabled={busy}><legend>Who can listen?</legend><label><input type="radio" checked={visibility==='public'} onChange={()=>{setVisibility('public');}}/>Public · {songCreditPrice('improvise','public').credits} credits</label><label><input type="radio" checked={visibility==='private'} onChange={()=>{setVisibility('private');}}/>Private · {songCreditPrice('improvise','private').credits} credits</label>{visibility==='public'&&<p>Your finished song, including parts of your clip used in it, appears in Community on the website and app. Choose Private to keep it to yourself.</p>}</fieldset>
  <p>Generate sends your recording to create your song. Your source recording is removed after processing. Failed or cancelled songs return reserved credits. A higher price needs your confirmation.</p><GenerationAccountNotice account={account} credits={quote?.credits??songCreditPrice('improvise',visibility).credits} returnTo="/improvise" onSignIn={()=>void signIn()} onRefresh={()=>void checkAccount()}/>
  {account.state==='ready'&&canCreate!==true&&(canPrepare?<p>If the music studio is off, pressing Generate starts it. That usually takes 5–10 minutes, then your song begins automatically. You can close this page; we’ll email you when your song is ready.</p>:canCreate===false&&<p role="status">Song creation is unavailable right now. Your recording stays on your device and no credits have been used. Please try again later.</p>)}
  <div className="product-actions">{account.state!=='signed-out'&&<button className="primary" disabled={busy||account.state!=='ready'||account.available<(quote?.credits??songCreditPrice('improvise',visibility).credits)||(canCreate!==true&&!canPrepare)} onClick={generate}>{busy?'Preparing your song…':`Generate song · ${quote?.credits??songCreditPrice('improvise',visibility).credits} credits`}</button>}<button className="secondary" onClick={cancel}>Cancel</button></div>{open&&progress&&<GenerationProgress {...progress}/>}<p role="status">{message}</p></dialog>
  {ready&&<article><h3>Your new song</h3><audio controls preload="none" src={endpoint+'?id='+ready+'&file=audio'} aria-label="Play your new song"/><a href={endpoint+'?id='+ready+'&file=audio&download=1'} download>Download song</a><SongFeedback id={ready} product="improvise" account/></article>}
 </section>;
}
