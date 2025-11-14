import React, { useEffect, useState } from 'react';

export default function Notes({ token, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const fetchNotes = async () => {
    const res = await fetch('http://localhost:8080/notes', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => { fetchNotes(); }, []);

  const uploadFileAndSaveNote = async () => {
    let key = null;
    if (file) {
      const pres = await fetch(`http://localhost:8080/s3/presigned-url?filename=${encodeURIComponent(file.name)}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const presjson = await pres.json();
      await fetch(presjson.url, { method: 'PUT', body: file });
      key = presjson.key;
    }

    await fetch('http://localhost:8080/notes', {
      method: 'POST',
      headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title, content, s3Key: key })
    });
    setTitle(''); setContent(''); setFile(null);
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`http://localhost:8080/notes/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchNotes();
  };

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <button onClick={onLogout}>Logout</button>
      </div>

      <div style={{ marginBottom:20 }}>
        <h3>Create Note</h3>
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} style={{display:'block', width:400, marginBottom:8}}/>
        <textarea placeholder="content" value={content} onChange={e=>setContent(e.target.value)} style={{display:'block', width:400, height:120}}/>
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
        <button onClick={uploadFileAndSaveNote}>Save Note</button>
      </div>

      <div>
        <h3>Your Notes</h3>
        {notes.map(n => (
          <div key={n.id} style={{ border: '1px solid #ddd', padding:8, marginBottom:8 }}>
            <b>{n.title}</b> <small>({new Date(n.createdAt).toLocaleString()})</small>
            <p>{n.content}</p>
            {n.s3Key && <a href={`https://YOUR_BUCKET_NAME.s3.amazonaws.com/${n.s3Key}`} target="_blank" rel="noreferrer">Open attachment</a>}
            <div><button onClick={()=>deleteNote(n.id)}>Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
