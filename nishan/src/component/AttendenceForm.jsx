import React, { useState } from 'react'

const AttendenceForm = () => {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/savefeedback', {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, feedback })
      });
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }
      
      await response.json();
      alert('Form submitted successfully!');
      
      // Clear form after successful submission
      setEmail('');
      setName('');
      setFeedback('');
      
    } catch (error) {
      alert(`Failed to submit form: ${error.message}`);
    }
  }

  return (
    <div>
      <form className='rounded' onSubmit={handleSubmit}>
        <h1 className='text-center'>ATTENDENCE FORM </h1>
        <label htmlFor='name'>Name:</label>
        <input type="text" id='name' className='form-control'
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <br />

        <label htmlFor='email'>Email:</label>
        <input type="text" id='email' className='form-control'
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <br />

        <label htmlFor='feedback'>Feedback:</label>
        <input type="text" id='feedback' className='form-control'
          value={feedback}
          onChange={e => setFeedback(e.target.value)} />
        <br />

        <button className='btn'>Submit</button>
      </form>
    </div>
  )
}

export default AttendenceForm
