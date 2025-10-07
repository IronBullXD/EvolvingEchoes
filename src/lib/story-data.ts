
export const story = {
  start: {
    text: "You find yourself in a dimly lit tavern. A mysterious figure approaches you.",
    choices: [
      { text: "Talk to the figure", next: "talk" },
      { text: "Ignore the figure", next: "ignore" }
    ]
  },
  talk: {
    text: "The figure offers you a quest. 'I need you to retrieve a lost artifact,' they say.",
    choices: [
      { text: "Accept the quest", next: "accept" },
      { text: "Decline the quest", next: "decline" }
    ]
  },
  ignore: {
    text: "You ignore the figure and they walk away. You finish your drink and leave the tavern.",
    choices: [
      { text: "Go home", next: "end" }
    ]
  },
  accept: {
    text: "You accept the quest. The figure gives you a map and wishes you luck.",
    choices: [
      { text: "Begin your journey", next: "end" }
    ]
  },
  decline: {
    text: "You decline the quest. The figure seems disappointed but understands.",
    choices: [
      { text: "Leave the tavern", next: "end" }
    ]
  },
  end: {
    text: "Your adventure has come to an end... for now.",
    choices: []
  }
};
