export type Task={id:string;title:string;status:string;owner_name:string;readyForReview:boolean};
export function TaskRow({task}:{task:Task}) {
 return <tr><td>{task.id}</td><td>{task.title}</td><td>{task.owner_name}</td><td>{task.status}</td></tr>;
}
