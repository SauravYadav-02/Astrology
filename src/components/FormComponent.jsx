import React, { useState } from "react";
import FormValidation from "./FormValidation";
import bgImage from "../assets/image/bgfomimage.png"; // Replace with your image path

const FormComponent = () => {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState(null);
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify({ username, email, age, gender }, null, 2));
  };

  return (
   <div className="h-[600px] relative flex items-center justify-center bg-[#F5E5B1] overflow-hidden m-9 rounded-4xl">
      {/* Background Image */}
      <img
        src={bgImage}
        alt="Astrology Background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />

      {/* Form */}
      <form
        className="relative bg-[#5C4033] text-[#F5E5B1] rounded-2xl shadow-2xl p-10 w-full max-w-lg
                   backdrop-blur-md z-10"
        onSubmit={handleSubmit}
      >
        <h4 className="text-2xl font-bold mb-8 text-center">
          Contact To AstroGuide
        </h4>

        <FormValidation
          type="text"
          label="Name"
          plsh='Enter your name'
          minLength={2}
          maxLength={10}
          required
          valueSate={username}
          onChange={(val) => setUsername(val)}
        />

        <FormValidation
          type="email"
          label="Email"
          plsh='Enter your email'
          required
          valueSate={email}
          onChange={(val) => setEmail(val)}
        />

        <FormValidation
          type="number"
          label="Age"
          plsh='Enter your age'
          min={1}
          max={100}
          required
          valueSate={age}
          onChange={(val) => setAge(val)}
        />

        <FormValidation
          type="radio"
          label="Gender"
          name="gender"
          options={[
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
            { label: "Other", value: "other" },
          ]}
          valueSate={gender}
          onChange={(val) => setGender(val)}
          required
        />

        <button
          type="submit"
          className="w-full mt-6 py-3 bg-[#F5E5B1] text-[#5C4033] font-semibold rounded-xl shadow-lg
                     hover:scale-105 transform transition-all duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormComponent;