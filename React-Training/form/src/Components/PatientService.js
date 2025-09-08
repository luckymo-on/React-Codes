let mockPatients=[];
export const addPatients= async (patient) => {
    const id=`P${(mockPatients.length+1).toString().padStart(3,'0')}`;
    mockPatients.push({...patient,patientID:id});
};
export const getPatients=async () => {

    return [...mockPatients];
};

//PatientInformation.js
import{getPatients} from patientservice
export const PatientInformation = ({ patientID }) => {
    const [patient, setPatient] = useState(null);
  
    useEffect(() => {
        const fetchPatient=async()=>{
            const patient1= await getPatients();
            const found=patient1.find((p)=>(
                p.patientID===patientID
            ));
            if(found) setPatient(found);
        }
        fetchPatient();
    },[patientID]);
    if(!patient) return <div>Loading....</div>;
    return(
        <div>
            <p>Patient ID:{patient.patientID}</p><br/>
            <p>Name:{patient.name}</p>
            <p>:{patient.patientID}</p>
            <p>Patient ID:{patient.patientID}</p>
            <p>Patient ID:{patient.patientID}</p>
        </div>
    );
};
//PatientRegistrationForm.js
import React, { useState } from 'react';
import { addPatient } from './PatientService';
const PatientRegistrationForm = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    condition: '',
    lastVisit: '',
  });
const [errors,setErrors]=useState(null);

const validate=()=>{
    const numErrors=[];
    if(!formData.name.trim()) numErrors.name="NO name";
    if(!formData.age) numErrors.age="NO AGE";
    if(!formData.gender) numErrors.gender="NO gender";
    if(!formData.condition) numErrors.condition="NO condition";
    if(!formData.lastVisit) numErrors.lastVisit="NO last visit";

    setErrors[numErrors];
    return Object.keys(newErrors).length===0;
};
const handleChange=(e)=>{
    e.preventDefault();
    if(!validate()) return;
    await addPatient(formData);
    if(onRegister) onRegister(formData);
    setFormData({ name: '', age: '', gender: '', condition: '', lastVisit: '' });
    setErrors({});
};
return(
    <form onSubmit={handleSubmit}>
    <input placeholder="Name" name="name" value={formData.name} onChange={handleChange} />
    {errors.name && <div>{errors.name}</div>}

    <input placeholder="Age" name="age" value={formData.age} onChange={handleChange} />
    {errors.age && <div>{errors.age}</div>}

    <select name="gender" value={formData.gender} onChange={handleChange}>
      <option value="">Select Gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
    </select>
    {errors.gender && <div>{errors.gender}</div>}

    <input placeholder="Condition" name="condition" value={formData.condition} onChange={handleChange} />
    {errors.condition && <div>{errors.condition}</div>}

    <input placeholder="Last Visit (YYYY-MM-DD)" name="lastVisit" value={formData.lastVisit} onChange={handleChange} />
    {errors.lastVisit && <div>{errors.lastVisit}</div>}

    <button type="submit">Register Patient</button>
  </form>
);
};
export default PatientRegistrationForm;