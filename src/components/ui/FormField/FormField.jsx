import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function FormField({
  elementType,
  labelText,
  id,
  inputName,
  inputType,
  className,
  placeholder,
  value,
  onChange,
  onBlur,
  inputIcon,
  errors,
  touched,
  options,
}) {
  const renderElement = () => {
    switch (elementType) {
      case "input":
        return (
          <>
            <input
              name={inputName}
              type={inputType}
              className={`form-control ${className}`}
              placeholder={placeholder}
              id={id}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
            ></input>
          </>
        );
      case "textarea":
        return (
          <>
            <textarea
              name={inputName}
              className={`form-control ${className}`}
              placeholder={placeholder}
              id={id}
              value={value}
              onChange={onChange}
              onBlur={onBlur}
            ></textarea>
          </>
        );
      case "select":
        return (
          <>
            <div>
              <select
                id={id}
                className={`form-control ${className}`}
                name={inputName}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
              >
                <option value="" disabled>
                  {placeholder}
                </option>
                {options.map((option, index) => (
                  <option key={index} value={option.value}>
                    {option.text}
                  </option>
                ))}
              </select>
            </div>
          </>
        );
    }
  };
  return (
    <>
      <div>
        {labelText && (
          <label htmlFor={id} className="text-sm mb-1">
            {labelText}
          </label>
        )}
        <div className="relative">
          {renderElement()}
          <FontAwesomeIcon
            icon={inputIcon}
            className="text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"
          />
        </div>
        {errors && touched ? <p className="text-red-500">* {errors}</p> : ""}
      </div>
    </>
  );
}
