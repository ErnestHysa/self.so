export const getYear = (date: string) => {
  if (!date) return '';
  const dateObject = new Date(date);
  return isNaN(dateObject.getFullYear()) ? '' : String(dateObject.getFullYear());
};

export const getShortMonth = (date: string) => {
  const dateObject = new Date(date);
  return (dateObject.toLocaleDateString('en-us', { month: 'short' }) === 'Invalid Date') ? '' : dateObject.toLocaleDateString('en-us', { month: 'short' });
};
