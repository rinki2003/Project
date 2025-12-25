from flask import Flask, request, jsonify
from database import db
from models import Task, Comment
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///data.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()
@app.route('/')
def home():
    return "Backend is running!", 200


# ---------------------- Add Comment ----------------------
@app.route('/tasks/<int:task_id>/comments', methods=['POST'])
def add_comment(task_id):
    task = Task.query.get(task_id)
    if not task:
        task = Task(id=task_id, title=f'Sample Task {task_id}')
        db.session.add(task)
    comment = Comment(text=request.json['text'], task=task)
    db.session.add(comment)
    db.session.commit()
    return jsonify({'id': comment.id, 'text': comment.text}), 201

# ---------------------- Get Comments ----------------------
@app.route('/tasks/<int:task_id>/comments', methods=['GET'])
def get_comments(task_id):
    comments = Comment.query.filter_by(task_id=task_id).all()
    return jsonify([{'id': c.id, 'text': c.text} for c in comments])

# ---------------------- Update Comment ----------------------
@app.route('/tasks/<int:task_id>/comments/<int:comment_id>', methods=['PUT'])
def update_comment(task_id, comment_id):
    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404
    comment.text = request.json['text']
    db.session.commit()
    return jsonify({'id': comment.id, 'text': comment.text})

# ---------------------- Delete Comment ----------------------
@app.route('/tasks/<int:task_id>/comments/<int:comment_id>', methods=['DELETE'])
def delete_comment(task_id, comment_id):
    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404
    db.session.delete(comment)
    db.session.commit()
    return '', 204

if __name__ == '__main__':
    app.run(debug=True)

