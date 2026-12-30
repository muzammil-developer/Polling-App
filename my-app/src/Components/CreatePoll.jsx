import "./CreatePoll.css";
import { useState } from "react";
import firebaseService from "../services/firebase";
const CreatePoll = () => {
  const [options, setOptions] = useState([]);
  const [pollTitle, setPollTitle] = useState("");

  const addOptionsHandler = () => {
    const newOption = {
      value: "",
      id: Math.random(),
    };

    setOptions([...options, newOption]);
  };

  const onInputChange = (e, index) => {
    const optionsCopy = [...options];

    optionsCopy[index].value = e.target.value;

    setOptions(optionsCopy);
  };

  const removeOptions = (index) => {
    const optionsCopy = [...options];
    optionsCopy.splice(index, 1);
    setOptions(optionsCopy);
  };

  const submitPoll = async () => {
    const firebaseOptions = {};
    const validOptions = options.filter(option => option.value.trim());

    validOptions.forEach((option, index) => {
      firebaseOptions[`opt_${index}`] = {
        value: option.value,
        vote: 0,
      };
    });

    const poll = {
      title: pollTitle,
      options: firebaseOptions,
    };

    firebaseService.createPoll(poll);

    setOptions([]);
    setPollTitle("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Poll Title"
        value={pollTitle}
        onChange={(e) => setPollTitle(e.target.value)}
      />

      <div className="polling-options-container">
        <button onClick={addOptionsHandler}>Add Options</button>

        <div className="polling-options">
          {options.map((option, index) => {
            return (
              <div className="polling-options-field" key={option.id}>
                <input
                  type="text"
                  value={option.value}
                  onChange={(e) => onInputChange(e, index)}
                />
                <button onClick={() => removeOptions(index)}>Remove</button>
              </div>
            );
          })}
        </div>
      </div>
      <button disabled={options.length < 2} onClick={submitPoll}>
        Submit
      </button>
    </div>
  );
};

export default CreatePoll;
