import PollResult from './PollResult';
import './PollsCard.css';

const PollsCard = ({ poll, alreadyVotedPolls, onChangeVote, deletePoll }) => {
  return (
    <div className="polls-card">
      <div className='polls-card-header'>
        <p>{poll.title}</p>
        <button onClick={() => deletePoll(poll.id)}>Delete</button>
      </div>

      <PollResult poll={poll} />

      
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
};

export default PollsCard;
