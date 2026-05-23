import { useState, useCallback } from 'react';

/**
 * Reusable form hook.
 * Handles field values, touched state, and validation errors.
 *
 * @param {object}   initialValues - shape: { fieldName: defaultValue }
 * @param {function} validate      - (values) => { fieldName: errorMsg }
 */
const useForm = (initialValues, validate) => {
  const [values,  setValues]  = useState(initialValues);
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});

  // Update a single field and clear its error
  const handleChange = useCallback(
    (field, value) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
    },
    [errors]
  );

  // Mark field as touched and validate it
  const handleBlur = useCallback(
    (field) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      if (validate) {
        const errs = validate(values);
        setErrors((prev) => ({ ...prev, [field]: errs[field] }));
      }
    },
    [values, validate]
  );

  // Validate all fields; returns true if no errors
  const validateAll = useCallback(() => {
    if (!validate) return true;
    const errs = validate(values);
    setErrors(errs);
    setTouched(
      Object.keys(values).reduce((acc, k) => ({ ...acc, [k]: true }), {})
    );
    return Object.keys(errs).length === 0;
  }, [values, validate]);

  // Replace all values (e.g. when pre-filling an edit form)
  const resetForm = useCallback(
    (newValues = initialValues) => {
      setValues(newValues);
      setErrors({});
      setTouched({});
    },
    [initialValues]
  );

  return { values, errors, touched, handleChange, handleBlur, validateAll, resetForm, setValues };
};

export default useForm;
