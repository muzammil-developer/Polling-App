import {
    onValue,
    ref,
    push,
    update,
    increment,
    remove,
  } from "firebase/database";
  import { db } from "../firebase";
  
  const firebaseService = {
    getPolls: (callback) => {
      try {
        return onValue(ref(db, "polls"), (snapshot) => {
          const data = snapshot.val() || {};
          callback(data);
        });
      } catch (err) {
        console.log(err);
      }
    },
    updatePoll: async (pollKey, optionsKey) => {
      try {
        const keyRef = ref(db, `polls/${pollKey}/options/${optionsKey}`);
        await update(keyRef, { vote: increment(1) });
      } catch (err) {
        console.log(err);
      }
    },
    deletePoll: async (pollKey) => {
      try {
        const keyRef = ref(db, `polls/${pollKey}`);
        await remove(keyRef);
      } catch (err) {
        console.log(err);
      }
    },
    createPoll: async (poll) => {
      try {
        await push(ref(db, "polls"), poll);
      } catch (err) {
        console.log(err);
      }
    },
  };
  
  export default firebaseService;