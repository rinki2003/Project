import React, { useState, useEffect } from "react";
import "./App.css"; // import the CSS file

function CommentBox({ taskId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const API_URL = `http://localhost:5000/tasks/${taskId}/comments`;

  // Fetch comments on mount
  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setComments(data));
  };

  const addComment = () => {
    if (!text) return;
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    }).then(() => {
      setText("");
      fetchComments();
    });
  };

  const updateComment = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: editText })
    }).then(() => {
      setEditId(null);
      fetchComments();
    });
  };

  const deleteComment = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => fetchComments());
  };

  return (
    <div className="container">
      <h1>Comments</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write a comment"
      />
      <button className="add-btn" onClick={addComment}>Add</button>

      <ul>
        {comments.map(c => (
          <li key={c.id}>
            {editId === c.id ? (
              <>
                <input
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                />
                <button className="save-btn" onClick={() => updateComment(c.id)}>Save</button>
                <button className="cancel-btn" onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {c.text}
                <div>
                  <button className="edit-btn" onClick={() => { setEditId(c.id); setEditText(c.text); }}>Edit</button>
                  <button className="delete-btn" onClick={() => deleteComment(c.id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CommentBox;
