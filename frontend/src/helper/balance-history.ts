import type { TransactionItem } from '../services/get-transactions';

export function getBalanceHistory(
  transactions: TransactionItem[],
  currentBalance: number,
) {
  const changes = transactions.map((transaction) => ({
      netChange:
        transaction.amount -
        (transaction.description === 'LOTTO_ROYALE' ||
        transaction.description === 'lotto-royale'
          ? 5
          : 1),
    }));

  const totalChange = changes.reduce((total, game) => total + game.netChange, 0);
  let balance = currentBalance - totalChange;
  const history = [{ play: 0, balance }];

  for (const [index, game] of changes.entries()) {
    balance += game.netChange;
    history.push({ play: index + 1, balance });
  }

  return history;
}
