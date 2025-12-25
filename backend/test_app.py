import pytest
from app import app

@pytest.fixture
def client():
    with app.test_client() as client:
        yield client

def test_add_get_delete_comment(client):
    # Add comment
    res = client.post('/tasks/1/comments', json={"text": "Test Comment"})
    assert res.status_code == 201
    comment = res.get_json()
    comment_id = comment['id']

    # Get comments
    res = client.get('/tasks/1/comments')
    data = res.get_json()
    assert len(data) == 1
    assert data[0]['text'] == "Test Comment"

    # Update comment
    res = client.put(f'/tasks/1/comments/{comment_id}', json={"text": "Updated"})
    assert res.status_code == 200
    assert res.get_json()['text'] == "Updated"

    # Delete comment
    res = client.delete(f'/tasks/1/comments/{comment_id}')
    assert res.status_code == 200

    # Confirm deletion
    res = client.get('/tasks/1/comments')
    assert len(res.get_json()) == 0
