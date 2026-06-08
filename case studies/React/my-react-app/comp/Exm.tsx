export default function Exm() {
    const users = [
        {id:1,name:"manu"}, {id:2,name:"sonu"}
    ];

return <ol>{users.map(u => <li key={u.id}>{u.name}</li>)}</ol>;
  
}
