import React, {useState} from "react";
import {Modal, Button, Form} from "react-bootstrap";

function EditModal({post, onClose, onSave}) {
  // create modal form default state to post items
  const [form, setForm] = useState({
    title: post.title,
    body: post.body,
  });

  // edit the form when user edits form
  const handleChange = (event) => {
    setForm({...form, [event.target.name]: event.target.value});
  };

  // save the post with new info
  const handleSubmit = () => {
    onSave(post.id, form);
    onClose();
  };

  return (
    // use bootstrap modal elements from react bootstrap
    <Modal show onHide={onClose}>
      <div className="m-3">
        <Modal.Title>Edit Post</Modal.Title>
        <Form>
          <Form.Label>Post Title</Form.Label>
          <Form.Control type="text" name="title" value={form.title} onChange={handleChange} required/>
          <Form.Label>Post Content</Form.Label>
          <Form.Control as="textarea" rows={5} name="body" value={form.body} onChange={handleChange} required/>
        </Form>
        <div className="mt-3">
          <Button variant="secondary" onClick={onClose}> Cancel </Button>
          <Button variant="success" onClick={handleSubmit}>Save Changes</Button>
        </div>
      </div>
    </Modal>
  );
}

export default EditModal;