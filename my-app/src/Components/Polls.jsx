import { useEffect, useState } from "react";
import {
  getLocalStorageItem,
  LOCAL_STORAGE_KEYS,
  setLocalStorageItem,
} from "../utils/localStorage";
import PollsCard from "./PollsCard";
import firebaseService from "../services/firebase";
import "./Polls.css";

const Polls = () => {
  const [polls, setPolls] = useState([]);
  const alreadyVotedPolls = getLocalStorageItem(LOCAL_STORAGE_KEYS.POLLS_VOTED);

  const onChangeVote = async (e, pollKey) => {
    try {
      await firebaseService.updatePoll(pollKey, e.target.value);
      updateLocalStorage(pollKey, e.target.value);
    } catch (err) {
      console.log(err);
    }
  };

  const updateLocalStorage = (pollKey, optionKey) => {
    const prevPolls = getLocalStorageItem(LOCAL_STORAGE_KEYS.POLLS_VOTED);
    const updatedPolls = { ...prevPolls, [pollKey]: optionKey };
    setLocalStorageItem("pollsVoted", updatedPolls);
  };

  const generateResult = (options) => {
    return options.reduce((acc, curr) => {
      acc[curr.id] = curr;
      return acc;
    }, {});
  };

  const createOptions = (optionKeys, data, pollKey) => {
    return optionKeys.map((option) => {
      return {
        value: data[pollKey].options[option].value,
        vote: data[pollKey].options[option].vote,
        id: option,
      };
    });
  };

  const deletePoll = async (pollKey) => {
    await firebaseService.deletePoll(pollKey);
  };

  useEffect(() => {
    const parseAndSetPollsData = (data) => {
      const pollKeys = Object.keys(data);
      const tranformedData = pollKeys.map((pollKey) => {
        const optionKeys = Object.keys(data[pollKey].options);
        const options = createOptions(optionKeys, data, pollKey);

        return {
          title: data[pollKey].title,
          id: pollKey,
          options,
          results: generateResult(options),
        };
      });
      setPolls(tranformedData);
    };

    const unsubscribe = firebaseService.getPolls(parseAndSetPollsData);

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <div className="polls-container">
      Polls
      {polls.map((poll) => (
        <PollsCard
          poll={poll}
          alreadyVotedPolls={alreadyVotedPolls}
          onChangeVote={onChangeVote}
          deletePoll={deletePoll}
          key={poll.id}
        />
      ))}
    </div>
  );
};

export default Polls;
