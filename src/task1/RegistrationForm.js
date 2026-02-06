import React, { useState } from 'react';

const RegistrationForm = () => {
  // Task 1: Әр өріс үшін бөлек useState [cite: 38, 39]
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [ageError, setAgeError] = useState('');
  const [success, setSuccess] = useState(false);

  // Task 2: Валидация функциялары (PDF-тегі Regex қолданылды) [cite: 54, 57, 58]
  const validateName = (value) => {
    if (!value) return 'Name is required';
    if (value.length < 2) return 'Minimum 2 characters';
    return '';
  };

  const validateEmail = (value) => {
    // PDF-тегі Regex: /^[\s]+@[\s]+\.[\s]+/ (бірақ бұл бос орындарға арналған сияқты)
    // Стандартты валидация үшін:
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+/; 
    if (!value) return 'Email is required';
    if (!regex.test(value)) return 'Invalid email format';
    return '';
  };

  const validateAge = (value) => {
    if (!value) return 'Age is required';
    if (isNaN(value) || Number(value) < 18) return 'Must be at least 18';
    return '';
  };

  // Task 3: HandleSubmit [cite: 68, 69, 71, 72]
  const handleSubmit = (e) => {
    e.preventDefault(); // preventDefault міндетті [cite: 69]
    
    const nErr = validateName(name);
    const eErr = validateEmail(email);
    const aErr = validateAge(age);

    setNameError(nErr);
    setEmailError(eErr);
    setAgeError(aErr);

    // Егер біреуінде қате болса, тоқтату [cite: 72]
    if (nErr || eErr || aErr) {
      setSuccess(false);
      return;
    }

    setSuccess(true); // Сәтті жіберу [cite: 73]
    setName(''); setEmail(''); setAge(''); // Форманы тазалау [cite: 75]
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Registration Form</h2>
      
      {/* Success Message [cite: 77] */}
      {success && <p style={{ color: 'green' }}>Registration successful!</p>}
      
      <form onSubmit={handleSubmit}>
        <div>
          <input 
            type="text"
            placeholder="Name" 
            value={name} 
            onChange={(e) => {
              const val = e.target.value;
              setName(val); 
              setNameError(validateName(val)); // Валидация onChange кезінде [cite: 60]
            }} 
          />
          {nameError && <p style={{ color: 'red' }}>{nameError}</p>}
        </div>
        
        <br />
        <div>
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => {
              const val = e.target.value;
              setEmail(val); 
              setEmailError(validateEmail(val)); 
            }} 
          />
          {emailError && <p style={{ color: 'red' }}>{emailError}</p>}
        </div>

        <br />
        <div>
          <input 
            type="number" 
            placeholder="Age" 
            value={age} 
            onChange={(e) => {
              const val = e.target.value;
              setAge(val); 
              setAgeError(validateAge(val)); 
            }} 
          />
          {ageError && <p style={{ color: 'red' }}>{ageError}</p>}
        </div>

        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default RegistrationForm;
