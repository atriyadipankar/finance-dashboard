const categories = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Bills', 'Health', 'Salary', 'Freelance', 'Investment'];

const descriptions = {
  Food: ['Grocery Store', 'Restaurant Dinner', 'Coffee Shop', 'Food Delivery', 'Lunch'],
  Transport: ['Uber Ride', 'Gas Station', 'Metro Card', 'Parking Fee', 'Car Service'],
  Shopping: ['Amazon Order', 'Clothing Store', 'Electronics', 'Home Decor', 'Books'],
  Entertainment: ['Netflix', 'Movie Tickets', 'Concert', 'Gaming', 'Spotify'],
  Bills: ['Electricity', 'Water Bill', 'Internet', 'Phone Bill', 'Rent'],
  Health: ['Pharmacy', 'Gym Membership', 'Doctor Visit', 'Health Insurance', 'Dental'],
  Salary: ['Monthly Salary', 'Bonus', 'Overtime Pay'],
  Freelance: ['Web Project', 'Consulting', 'Design Work', 'Writing'],
  Investment: ['Stock Dividend', 'Interest Income', 'Rental Income'],
};

const incomeCategories = ['Salary', 'Freelance', 'Investment'];

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

export function generateTransactions(count = 50) {
  const txns = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const cat = categories[rand(0, categories.length - 1)];
    const type = incomeCategories.includes(cat) ? 'income' : 'expense';
    const descs = descriptions[cat];
    const daysAgo = rand(0, 180);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    txns.push({
      id: i + 1,
      date: date.toISOString().split('T')[0],
      description: descs[rand(0, descs.length - 1)],
      category: cat,
      type,
      amount: type === 'income' ? rand(500, 8000) : rand(5, 500),
    });
  }
  return txns.sort((a, b) => b.date.localeCompare(a.date));
}

export const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#06b6d4'];
