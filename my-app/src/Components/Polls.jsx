import { onValue, ref, update, increment } from "firebase/database";
import { useEffect, useState } from "react";
import { db } from "../firebase";

const Polls = () => {
  const [polls, setPolls] = useState([]);

  const onChangeVote = async (e, pollKey) => {
    try {
      const keyRef = ref(db, `polls/${pollKey}/options/${e.target.value}`);
      await update(keyRef, { vote: increment(1) });
      updateLocalStorage(pollKey, e.target.value);
    } catch (err) {
      console.log(err);
    }
  };

  const updateLocalStorage = (pollKey, optionKey) => {
    const prevPolls = JSON.parse(localStorage.getItem("pollsVoted"));
    const updatedPolls = { ...prevPolls, [pollKey]: optionKey };

    localStorage.setItem("pollsVoted", JSON.stringify(updatedPolls));
  };

  const generateResult = (options) => {
    return options.reduce((acc, curr) => {
      acc[curr.id] = curr;
      return acc;
    }, {});
  };

  useEffect(() => {
    const unsubscribe = onValue(ref(db, "polls"), (snapshot) => {
      const data = snapshot.val() || {};
      const pollKeys = Object.keys(data);
      const tranformedData = pollKeys.map((pollKey) => {
        const optionKeys = Object.keys(data[pollKey].options);
        const options = optionKeys.map((option) => {
          return {
            value: data[pollKey].options[option].value,
            vote: data[pollKey].options[option].vote,
            id: option,
          };
        });

        return {
          title: data[pollKey].title,
          id: pollKey,
          options,
          results: generateResult(options),
        };
      });
      setPolls(tranformedData);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  console.log(polls)
  return (
    <div style={{ marginTop: "20px" }}>
      Polls
      {polls.map((poll) => {
        const alreadyVotedPolls = JSON.parse(
          localStorage.getItem("pollsVoted"),
        );
        return (
          <div
            key={poll.id}
            style={{
              backgroundColor: "lavender",
              padding: "20px",
              marginBottom: "20px",
            }}
          >
            <p>{poll.title}</p>
            Results:
            {
              Object.keys(poll.results).map((optionKey) => {
                console.log(poll.results[optionKey])
                return(
                  <div>
                    {poll.results[optionKey].value}: {poll.results[optionKey].vote}
                  </div>
                )
              })
            }
            <fieldset
              disabled={alreadyVotedPolls[poll.id]}
              onChange={(e) => onChangeVote(e, poll.id)}
            >
              <legend>{poll.title}</legend>
              {poll.options.map((option) => (
                <label key={`${poll.id}-${option.id}`}>
                  <input
                    type="radio"
                    value={option.id}
                    defaultChecked={alreadyVotedPolls[poll.id] === option.id}
                  />
                  <span>{option.value}</span>
                </label>
              ))}
            </fieldset>
          </div>
        );
      })}
    </div>
  );
};

export default Polls;
