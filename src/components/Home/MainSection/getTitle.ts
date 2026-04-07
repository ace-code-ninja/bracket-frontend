const P_TITLES = {
  selectionsOpened: {
    title: 'ENJOY THE MADNESS',
    subtitle:
      'Log in to check your picks, follow the leaderboard, and see how your bracket holds up as the tournament unfolds. Every correct pick brings you one step closer to the top.',
  },
};
const DEFAULT_TITLES = {
  selectionsOpened: {
    title: "It's time to make your picks!",
    subtitle: 'Submit your bracket',
    body: 'Entries must be submitted by {submitBracketDeadline}.',
  },
};

const titlesByClient = {
  p: P_TITLES,
  default: DEFAULT_TITLES,
};

export const getTitle = () => {
  const client = import.meta.env.VITE_CLIENT;
  return (
    titlesByClient[client as keyof typeof titlesByClient] ||
    titlesByClient.default
  );
};
