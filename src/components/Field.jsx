import './Field.css';

function Field({ name, label, type = 'text', error, wide }) {
  return (
    <label className={'form-field ' + (wide ? 'wide' : '')}>
      <span>{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={
          name === 'first'
            ? 'given-name'
            : name === 'last'
              ? 'family-name'
              : name === 'email'
                ? 'email'
                : name === 'address'
                  ? 'street-address'
                  : name === 'city'
                    ? 'address-level2'
                    : name === 'postal'
                      ? 'postal-code'
                      : undefined
        }
        placeholder={name === 'country' ? 'United States' : ''}
        defaultValue={name === 'country' ? 'United States' : undefined}
      />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}

export default Field;
