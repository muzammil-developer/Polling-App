const PollResult = ({ poll }) => {
    return (
      <>
        Results:
        {Object.keys(poll.results).map((optionKey) => {
          return (
            <div key={`result-${optionKey}`}>
              {poll.results[optionKey].value}: {poll.results[optionKey].vote}
            </div>
          );
        })}
      </>
    );
  };
  
  export default PollResult;
