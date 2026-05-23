/** Client-side validation helpers. Return an object of { field: errorMsg }. */

export const validateExpense = (values) => {
  const errors = {};

  if (!values.title?.trim())
    errors.title = 'Title is required.';
  else if (values.title.trim().length < 2)
    errors.title = 'Title must be at least 2 characters.';
  else if (values.title.trim().length > 60)
    errors.title = 'Title must be under 60 characters.';

  if (!values.amount && values.amount !== 0)
    errors.amount = 'Amount is required.';
  else if (isNaN(parseFloat(values.amount)) || parseFloat(values.amount) <= 0)
    errors.amount = 'Amount must be a positive number.';

  if (!values.date?.trim())
    errors.date = 'Date is required.';
  else if (isNaN(new Date(values.date).getTime()))
    errors.date = 'Enter a valid date (YYYY-MM-DD).';

  if (!values.categoryId)
    errors.categoryId = 'Please select a category.';

  if (values.description && values.description.length > 200)
    errors.description = 'Description must be under 200 characters.';

  return errors;
};

export const validateCategory = (values) => {
  const errors = {};
  if (!values.name?.trim())
    errors.name = 'Category name is required.';
  else if (values.name.trim().length < 2)
    errors.name = 'Name must be at least 2 characters.';
  else if (values.name.trim().length > 30)
    errors.name = 'Name must be under 30 characters.';
  return errors;
};

export const validateAuth = (values, isSignUp = false) => {
  const errors = {};
  if (!values.email?.trim())
    errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'Enter a valid email address.';

  if (!values.password)
    errors.password = 'Password is required.';
  else if (values.password.length < 6)
    errors.password = 'Password must be at least 6 characters.';

  if (isSignUp) {
    if (!values.name?.trim()) errors.name = 'Full name is required.';
    if (values.password !== values.confirmPassword)
      errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
};
