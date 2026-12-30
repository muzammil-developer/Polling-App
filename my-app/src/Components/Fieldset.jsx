const Fieldset = ({ poll, alreadyVotedPolls, onChangeVote }) => {
    return (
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
    )
};

export default Fieldset;