import type { TransactionItem } from '../services/get-transactions';

export function getBalanceHistory(
  transactions: TransactionItem[],
  currentBalance: number,
) {
  const changes = transactions
    .map((transaction, originalIndex) => ({
      date: new Date(transaction.date).getTime(),
      originalIndex,
      netChange:
        transaction.amount -
        (transaction.description === 'LOTTO_ROYALE' ||
        transaction.description === 'lotto-royale'
          ? 5
          : 1),
    }))
    .sort((first, second) => {
      if (!Number.isFinite(first.date)) {
        return Number.isFinite(second.date)
          ? 1
          : first.originalIndex - second.originalIndex;
      }
      if (!Number.isFinite(second.date)) return -1;
      return first.date - second.date;
    });

  const totalChange = changes.reduce((total, game) => total + game.netChange, 0);
  let balance = currentBalance - totalChange;
  const history = [{ play: 0, balance }];

  for (const [index, game] of changes.entries()) {
    balance += game.netChange;
    history.push({ play: index + 1, balance });
  }

  return history;
}
