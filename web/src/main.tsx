import {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {TaskRow,type Task} from './TaskRow';
function App(){
 const [tasks,setTasks]=useState<Task[]>([]);
 const [error,setError]=useState('');
 const [loading,setLoading]=useState(true);
 useEffect(()=>{fetch('/api/tasks').then(r=>{if(!r.ok)throw Error('Unable to load queue');return r.json()}).then(setTasks).catch(e=>setError(e.message)).finally(()=>setLoading(false))},[]);
 return <main style={{fontFamily:'system-ui',maxWidth:960,margin:'40px auto',padding:20}}><h1>Forge</h1><h2>Task queue</h2>{loading?<p>Loading…</p>:error?<p role="alert">{error}</p>:<table cellPadding={12}><thead><tr><th>ID</th><th>Task</th><th>Owner</th><th>Status</th></tr></thead><tbody>{tasks.map(task=><TaskRow key={task.id} task={task}/>)}</tbody></table>}</main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
