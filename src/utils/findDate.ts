import { Bracket } from '@/api/brackets/types';

const findEarliestDate = (dates: Date[]): Date | null => {
  if (dates.length === 0) return null;
  return dates.reduce((earliest, current) => {
    return current < earliest ? current : earliest;
  });
};

const findLatestDate = (dates: Date[]): Date | null => {
  if (dates.length === 0) return null;
  return dates.reduce((latest, current) => {
    return current > latest ? current : latest;
  });
};

export const findOpenBracketEarliestDate = (brackets: Bracket[]) => {
  if (!brackets || brackets.length === 0) return null;
  const openBrackets = brackets.map((bracket) => new Date(bracket.opensAt));
  return findEarliestDate(openBrackets);
};

export const findCloseBracketEarliestDate = (brackets: Bracket[]) => {
  if (!brackets || brackets.length === 0) return null;
  const closeBrackets = brackets.map((bracket) => new Date(bracket.closesAt));
  return findEarliestDate(closeBrackets);
};

export const findCloseBracketLatestDate = (brackets: Bracket[]) => {
  if (!brackets || brackets.length === 0) return null;
  const closeBrackets = brackets.map((bracket) => new Date(bracket.closesAt));
  return findLatestDate(closeBrackets);
};
