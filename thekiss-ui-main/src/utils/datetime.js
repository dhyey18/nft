export const getTimeDistance = (distance) => {
  if (distance < 0) {
    return { hours: 0, minutes: 0, seconds: 0, days: 0 };
  }
  const days = Math.floor(distance / (60 * 60 * 24));
  const hours = Math.floor((distance % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((distance % (60 * 60)) / 60);
  const seconds = Math.floor(distance % 60);

  return { hours, minutes, seconds, days };
};
