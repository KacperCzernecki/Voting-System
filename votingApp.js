let poll = new Map();
function addOption(option) {
  if (!option) {
    return "Option cannot be empty.";
  }
  if (!poll.has(option)) {
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
  }
  return `Option "${option}" already exists.`;
}
function vote(option, voterId) {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }
  const voters = poll.get(option);
  if (voters.has(voterId)) {
    return `Voter ${voterId} has already voted for "${option}".`;
  } else {
    voters.add(voterId);
    return `Voter ${voterId} voted for "${option}".`;
  }
}
function displayResults() {
  let lines = [];
  poll.forEach((voters, option) => {
    lines.push(`${option}: ${voters.size} votes`);
  });
  return `Poll Results:\n${lines.join("\n")}`;
}
