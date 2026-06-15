export const days = (val) => {
  const date = val !== undefined ? new Date(val) : new Date();
  return {
    valueOf: (formatStr) => {
      if (!formatStr) {
        return date.getTime();
      }
      if (formatStr === 'HH:mm') {
        const hrs = String(date.getHours()).padStart(2, '0');
        const mins = String(date.getMinutes()).padStart(2, '0');
        return `${hrs}:${mins}`;
      }
      return date.getTime();
    }
  };
};
