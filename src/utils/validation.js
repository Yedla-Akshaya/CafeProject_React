export const validateEmail = (
  email
) => {
  return /\S+@\S+\.\S+/.test(
    email
  );
};

export const validateReservation =
  (data) => {
    return (
      data.name &&
      data.date &&
      data.time &&
      data.guests > 0
    );
  };