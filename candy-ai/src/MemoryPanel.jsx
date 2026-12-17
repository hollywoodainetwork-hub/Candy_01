import {useEffect,useState} from "react";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

async function request(path,token,options={}) {
  const response=await fetch(API_BASE+path,{...options,headers:{"Content-Type":"application/json",Authorization:"Bearer "+token,...options.headers}});
  if(!response.ok){const body=await response.json().catch(()=>({}));throw Error(body.error||"Memory request failed.");}
  return response.status===204?null:response.json();
}

export default function MemoryPanel({token}) {
  const [items,setItems]=useState([]);
  const [draft,setDraft]=useState("");
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  async function load(){
    setLoading(true);setError("");
    try{setItems(await request("/api/memories",token));}
    catch(e){setError(e.message);}
    finally{setLoading(false);}
  }
  useEffect(()=>{if(token)load();},[token]);
  async function save(e){
    e.preventDefault();const content=draft.trim();if(!content||busy)return;
    setBusy(true);setError("");
    try{const item=await request("/api/memories",token,{method:"POST",body:JSON.stringify({content})});setItems(current=>[item,...current]);setDraft("");}
    catch(e){setError(e.message);}
    finally{setBusy(false);}
  }
  async function remove(id){
    setBusy(true);setError("");
    try{await request("/api/memories/"+encodeURIComponent(id),token,{method:"DELETE"});setItems(current=>current.filter(item=>item.id!==id));}
    catch(e){setError(e.message);}
    finally{setBusy(false);}
  }
  return <section className="memory-panel">
    <h3>PRIVATE SAVED MEMORIES</h3>
    <p>Add facts or preferences you explicitly want Candy to remember. Nothing is added automatically. Memories are tied to your signed-in Candy account.</p>
    <form onSubmit={save}>
      <textarea value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1000} rows="3" placeholder="Example: I prefer concise project updates." aria-label="New saved memory"/>
      <button disabled={busy||!draft.trim()}>Save memory</button>
    </form>
    {loading?<p>Loading saved memories…</p>:items.length===0?<p>No saved memories yet.</p>:items.map(item=><article className="saved-memory" key={item.id}><p>{item.content}</p><button type="button" className="link" disabled={busy} onClick={()=>remove(item.id)}>Delete</button></article>)}
    {error&&<p className="error">{error}</p>}
  </section>;
}
